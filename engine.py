"""TAYAR: deterministic delivery environment and exact graph search.
No third-party dependencies. All costs and locations are a game simulation.
"""
from dataclasses import dataclass, asdict
from functools import lru_cache
from math import hypot, ceil
from random import Random

# x/y are schematic map coordinates, not GPS. Benha is the depot (index 0).
PLACES = [
    ('بنها', 'Benha', 52, 13), ('العبور', 'Obour', 76, 47),
    ('الجيزة', 'Giza', 45, 76), ('الطالبية', 'Talbiya', 39, 81),
    ('الوراق', 'Warrak', 42, 60), ('شبرا الخيمة', 'Shubra', 51, 52),
    ('قليوب', 'Qalyub', 49, 40), ('طنطا', 'Tanta', 27, 7),
    ('قويسنا', 'Quesna', 42, 18), ('طوخ', 'Toukh', 53, 29),
    ('عين شمس', 'Ain Shams', 66, 59), ('مدينة نصر', 'Nasr City', 71, 70),
    ('مصر الجديدة', 'Heliopolis', 68, 64), ('المعادي', 'Maadi', 59, 87),
    ('المنيب', 'Mounib', 45, 88), ('فيصل', 'Faisal', 33, 77),
    ('الهرم', 'Haram', 32, 83), ('أكتوبر', 'October', 14, 75),
    ('الحصري', 'Hosary', 12, 80), ('الشيخ زايد', 'Zayed', 19, 65),
    ('الدقي', 'Dokki', 45, 70),
]
FOOD = ['كشري التحرير','بيتزا شرقي','كبدة وسجق','فراخ مشوية','فول وطعمية','حواوشي','برجر','شاورما','فتة','مشويات','كريب','سندوتشات','رز بلبن','مكرونة','فطير']

@dataclass(frozen=True)
class Order:
    id: int
    place: int
    reward: int
    sla: int
    priority: str
    food: str
    penalty: int

@dataclass(frozen=True)
class State:
    mask: int = 0
    location: int = 0

class Environment:
    def __init__(self, day=1, size=20):
        if not 1 <= size <= 20 or day < 1: raise ValueError('Invalid shift')
        self.day, self.size = day, size
        rng = Random(20261215 + (1 if size == 6 else day))
        sequence = list(range(1,21))
        # Same opening three on day 1; later days get a different manifest.
        if size == 6:
            # Fixed, openly selected teaching case: two equally optimal routes.
            sequence = [1, 2, 3, 7, 18, 12]
        elif day != 1: rng.shuffle(sequence)
        self.orders = []
        for i,p in enumerate(sequence[:size]):
            level = rng.choice(['عادي','مستعجل','VIP'])
            sla, penalty = {'عادي':(85,15),'مستعجل':(60,25),'VIP':(40,40)}[level]
            reward = rng.randrange(75, 161, 5)
            if (day == 1 or size == 6) and i < 3: reward = [100,120,140][i]
            self.orders.append(Order(i,p,reward,sla,level,rng.choice(FOOD),penalty))
        self.full = (1 << size)-1
        self.times = [[0]*len(PLACES) for _ in PLACES]
        for a,(_,_,x,y) in enumerate(PLACES):
            for b,(_,_,xx,yy) in enumerate(PLACES):
                if a != b: self.times[a][b] = max(10, 5*ceil((hypot(x-xx,y-yy)*1.65+5)/5))
        for p,t in [(1,45),(2,100),(3,150)]: self.times[0][p]=self.times[p][0]=t
        self._heuristics = {}

    def legal_actions(self, state):
        """Rolling dispatch: first three unserved IDs; next one unlocks after delivery."""
        return tuple(i for i in range(self.size) if not state.mask & (1<<i))[:3]

    def goal(self,state): return state.mask == self.full

    def leg(self, location, order_id):
        o = self.orders[order_id]
        minutes = self.times[location][o.place]
        fuel = ceil(minutes/5)
        late = o.penalty if minutes > o.sla else 0
        return dict(id=o.id, origin=location, destination=o.place, minutes=minutes,
                    reward=o.reward, fuel=fuel, late=late, net=o.reward-fuel-late,
                    score=minutes+fuel+late, sla=o.sla, priority=o.priority, food=o.food)

    def transition(self,state,order_id):
        if order_id not in self.legal_actions(state): raise ValueError('الأوردر ده مش متاح دلوقتي أو اتسلّم قبل كده')
        leg = self.leg(state.location, order_id)
        return State(state.mask | (1<<order_id), leg['destination']), leg

    @staticmethod
    def cost(leg, objective):
        if objective == 'time': return leg['minutes']
        if objective == 'profit': return leg['fuel']+leg['late']
        if objective == 'balanced': return leg['score']
        raise ValueError('Unknown objective')

    def heuristic(self,state,objective):
        """Sum of cheapest possible incoming edges to each unserved destination.
        Relax dispatch restrictions, allow any still-unserved node as predecessor.
        Every completion must pay one such incoming edge per destination.
        """
        key=(state,objective)
        if key in self._heuristics: return self._heuristics[key]
        remaining=[i for i in range(self.size) if not state.mask & (1<<i)]
        h=0
        for i in remaining:
            origins=[state.location]+[self.orders[j].place for j in remaining if j!=i]
            h+=min(self.cost(self.leg(a,i),objective) for a in origins)
        self._heuristics[key]=h
        return h

    def evaluate(self,route):
        state=State(); legs=[]
        for i in route:
            state,leg=self.transition(state,i); legs.append(leg)
        totals={k:sum(l[k] for l in legs) for k in ('minutes','reward','fuel','late','net','score')}
        return dict(route=list(route),legs=legs,delivered=len(legs),complete=self.goal(state),location=state.location,**totals,
                    on_time=sum(l['late']==0 for l in legs))

    def search(self, algorithm='astar', objective='balanced'):
        """Dispatch to the selected independent algorithm implementation."""
        from section_algorithms import ALGORITHMS
        if algorithm not in ALGORITHMS:
            raise ValueError('Unknown algorithm')
        if objective not in ('balanced', 'time', 'profit'):
            raise ValueError('Unknown objective')
        return ALGORITHMS[algorithm](self, State(), objective)

    def export(self):
        return dict(day=self.day,size=self.size,places=[dict(id=i,name=p[0],en=p[1],x=p[2],y=p[3]) for i,p in enumerate(PLACES)],
                    orders=[asdict(o) for o in self.orders],times=self.times)

@lru_cache(maxsize=32)
def benchmark(day,size):
    env=Environment(day,size)
    results=[env.search(a) for a in ('ucs','greedy','astar')]
    return dict(results=results,fastest=env.search('astar','time'),richest=env.search('astar','profit'))
