"""Run: python -m unittest -v. Brute-force verifies all three objectives on small cases."""
import unittest
from engine import Environment,State,benchmark

def brute(env,state,objective):
    if env.goal(state): return 0
    return min(env.cost(leg,objective)+brute(env,child,objective) for child,leg in (env.transition(state,i) for i in env.legal_actions(state)))

class Tests(unittest.TestCase):
    def test_opening(self):
        env=Environment(); self.assertEqual(env.legal_actions(State()),(0,1,2))
        self.assertEqual([env.leg(0,i)['minutes'] for i in range(3)],[45,100,150])
        self.assertEqual([env.leg(0,i)['reward'] for i in range(3)],[100,120,140])
        state,_=env.transition(State(),1); self.assertEqual(env.legal_actions(state),(0,2,3))
        with self.assertRaises(ValueError): env.transition(state,1)
        with self.assertRaises(ValueError): env.transition(state,19)
    def test_exact_small(self):
        for day in (1,2,3):
            env=Environment(day,6)
            for objective in ('balanced','time','profit'):
                expected=brute(env,State(),objective)
                self.assertEqual(env.search('ucs',objective)['cost'],expected)
                self.assertEqual(env.search('astar',objective)['cost'],expected)
                self.assertLessEqual(env.heuristic(State(),objective),expected)
    def test_demo_distinct_routes(self):
        for day in (1, 2, 8):
            u,g,a=benchmark(day,6)['results']
            self.assertEqual(u['score'],a['score'])
            self.assertGreater(g['score'],a['score'])
            self.assertEqual(len({tuple(r['route']) for r in (u,g,a)}),3)
            self.assertGreater(u['expanded'],a['expanded'])
            self.assertTrue(all(r['complete'] for r in (u,g,a)))
            self.assertTrue(all(t['h'] is None and t['priority']==t['g'] for t in u['trace']))
            self.assertTrue(all(t['priority']==t['h'] for t in g['trace']))
            self.assertTrue(all(t['priority']==t['g']+t['h'] for t in a['trace']))
    def test_full_shift(self):
        for day in (1,2,3):
            b=benchmark(day,20); u,g,a=b['results']; self.assertEqual(u['score'],a['score']); self.assertGreaterEqual(g['score'],a['score'])
            for r in [u,g,a,b['fastest'],b['richest']]:
                self.assertTrue(r['complete']); self.assertEqual(len(set(r['route'])),20)
                self.assertEqual(r['reward']-r['fuel']-r['late'],r['net']); self.assertEqual(r['minutes']+r['fuel']+r['late'],r['score'])
                self.assertLessEqual(b['fastest']['minutes'],r['minutes']); self.assertGreaterEqual(b['richest']['net'],r['net'])
if __name__=='__main__': unittest.main()
