"""Shared result formatting only; no search or queue logic here."""
from time import perf_counter

def make_result(env, algorithm, objective, path, cost, expanded, generated, peak, start_time):
    result = env.evaluate(path)
    return dict(algorithm=algorithm, objective=objective, cost=cost,
                expanded=expanded, generated=generated, peak_frontier=peak,
                runtime_ms=round((perf_counter()-start_time)*1000, 3), **result)
