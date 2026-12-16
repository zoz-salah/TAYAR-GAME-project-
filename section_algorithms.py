"""Actual game search, written like the AI lab: sort paths, pop, expand.
Each path entry is (State, step_cost, order_id). State is location + mask.
The graph is implicit: env.transition creates adjacent nodes on demand.
Run this file directly to compare the six-order demonstration.
"""
from time import perf_counter
from algorithms.common import make_result


def path_cost(path):
    g_cost = 0
    for node, cost, action in path:
        g_cost += cost
    return g_cost


def path_h_cost(path, env, objective='balanced'):
    last_node = path[-1][0]
    return env.heuristic(last_node, objective)


def path_f_cost(path, env, objective='balanced'):
    return path_cost(path) + path_h_cost(path, env, objective)


def ucs(env, start, objective='balanced'):
    env._heuristics.clear()
    start_time = perf_counter()
    visited = set()
    queue = [[(start, 0, None)]]
    expanded, generated, peak = 0, 1, 1
    trace = []
    while queue:
        queue.sort(key=path_cost)  # lowest g(n)
        path = queue.pop(0)
        node = path[-1][0]
        if node in visited:
            continue
        visited.add(node)
        if env.goal(node):
            return finish(env, 'ucs', objective, path, expanded, generated, peak, start_time, trace)
        expanded += 1
        record(trace, path, env, objective, 'ucs')
        for action in env.legal_actions(node):
            node2, leg = env.transition(node, action)
            if node2 not in visited:
                new_path = path.copy()
                new_path.append((node2, env.cost(leg, objective), action))
                queue.append(new_path)
                generated += 1
        peak = max(peak, len(queue))
    raise RuntimeError('No solution found')


def greedy_search(env, start, objective='balanced'):
    env._heuristics.clear()
    start_time = perf_counter()
    visited = set()
    queue = [[(start, 0, None)]]
    expanded, generated, peak = 0, 1, 1
    trace = []
    while queue:
        queue.sort(key=lambda path: path_h_cost(path, env, objective))  # lowest h(n)
        path = queue.pop(0)
        node = path[-1][0]
        if node in visited:
            continue
        visited.add(node)
        if env.goal(node):
            return finish(env, 'greedy', objective, path, expanded, generated, peak, start_time, trace)
        expanded += 1
        record(trace, path, env, objective, 'greedy')
        for action in env.legal_actions(node):
            node2, leg = env.transition(node, action)
            if node2 not in visited:
                new_path = path.copy()
                new_path.append((node2, env.cost(leg, objective), action))
                queue.append(new_path)
                generated += 1
        peak = max(peak, len(queue))
    raise RuntimeError('No solution found')


def a_star_search(env, start, objective='balanced'):
    env._heuristics.clear()
    start_time = perf_counter()
    visited = set()  # Safe here: game's heuristic is consistent.
    queue = [[(start, 0, None)]]
    expanded, generated, peak = 0, 1, 1
    trace = []
    while queue:
        queue.sort(key=lambda path: path_f_cost(path, env, objective))  # lowest g+h
        path = queue.pop(0)
        node = path[-1][0]
        if node in visited:
            continue
        visited.add(node)
        if env.goal(node):
            return finish(env, 'astar', objective, path, expanded, generated, peak, start_time, trace)
        expanded += 1
        record(trace, path, env, objective, 'astar')
        for action in env.legal_actions(node):
            node2, leg = env.transition(node, action)
            if node2 not in visited:
                new_path = path.copy()
                new_path.append((node2, env.cost(leg, objective), action))
                queue.append(new_path)
                generated += 1
        peak = max(peak, len(queue))
    raise RuntimeError('No solution found')


def record(trace, path, env, objective, algorithm):
    # Only record the first 12 expansions; UCS must not calculate h during search.
    if len(trace) >= 12:
        return
    state = path[-1][0]
    g = path_cost(path)
    h = None if algorithm == 'ucs' else path_h_cost(path, env, objective)
    trace.append(dict(location=state.location, delivered=state.mask.bit_count(),
                      g=g, h=h, priority=g if algorithm=='ucs' else h if algorithm=='greedy' else g+h))


def finish(env, algorithm, objective, path, expanded, generated, peak, start_time, trace):
    route = [action for node, cost, action in path[1:]]
    result = make_result(env, algorithm, objective, route, path_cost(path),
                         expanded, generated, peak, start_time)
    result['trace'] = trace
    return result


ALGORITHMS = {'ucs': ucs, 'greedy': greedy_search, 'astar': a_star_search}

if __name__ == '__main__':
    from engine import Environment, State
    env = Environment(1, 6)
    for name, search in ALGORITHMS.items():
        result = search(env, State())
        print(name, 'route:', result['route'], 'cost:', result['cost'],
              'minutes:', result['minutes'], 'profit:', result['net'],
              'expanded:', result['expanded'], 'ms:', result['runtime_ms'])
