# 🛵 TAYAR | طيّار — Final Edition

**Egyptian Delivery Simulator & AI Search Algorithms Comparison**

[**🇬🇧 English Documentation**](#english) · [**🇪🇬 اقرأ بالمصري**](#arabic)

### About the project

TAYAR is an Egyptian-themed delivery simulation developed for the **Artificial Intelligence course at Benha National University (BNU), academic year 2026/2027**.
under supervision of **ENG MARIAM MOHAMED & ENG HAGAR ABD-ELAHEM**
Players take on the role of a motorcycle delivery rider navigating Egyptian neighborhoods, managing delivery times, fuel expenses, and earnings.

The main academic objective is to implement and compare **Uniform-Cost Search (UCS), Greedy Best-First Search, and A\* Search** on the same delivery route optimization problem. The project combines a playable game, an interactive AI comparison lab, and a Python search engine written in a style similar to the course's practical sessions.

### نبذة عن المشروع

طيّار لعبة توصيل بطابع مصري، عملناها لمادة **الذكاء الاصطناعي (AI) في جامعة بنها الأهلية**. تحت اشراف :  م/مريم محمد و م/هاجر عبدالحليم
بتلعب بشخصية عريس الجنة، مندوب توصيل بيبدأ ورديته من بنها، وبيحاول يوصل الأوردرات ويوازن بين الوقت والمصاريف والمكسب. الهدف الأساسي إننا نطبق **UCS وGreedy Best-First وA\*** على نفس المشكلة ونقارن نتائجهم بطريقة عملية، من خلال لعبة ومعمل خوارزميات تفاعلي.

> Python 3.10+ · HTML · CSS · JavaScript · Canvas · No external dependencies

## 👥 Project Team | فريق العمل

| No. | Team member |
|:---:|---|
| 1 | Ziad Salah |
| 2 | ZIAD MOHAMED |
| 3 | HASSAN TAREK |
| 4 | AHMED MORAD |
| 5 | MOHAMED WALEED |

---

## English

[🇪🇬 Switch to Arabic (Egyptian dialect)](#arabic)

### 1. Main features

- **Story mode:** Follow the rider from his Egyptian home to his daily delivery shift.
- **Manual delivery:** Choose from up to three available orders, manage the route, and ride through different Egyptian areas.
- **Motorcycle controls:** Accelerate, brake, change lanes, use the horn, and avoid moving vehicles. Overtakes and collisions are tracked separately.
- **AI autopilot:** Let the selected search algorithm plan the delivery route, while a separate driving controller handles traffic and lane changes.
- **Interactive map and shift ledger:** Track deliveries, current location, simulated time, revenue, fuel expenses, late penalties, and net earnings.
- **AI research lab:** Compare route quality, travel time, net profit, explored states, queue size, and execution time.
- **Two modes:** A regular 20-order shift and a fixed 6-order demonstration for the project discussion.
- **Music and sound:** Add multiple local audio tracks, switch between songs, and adjust music and motorcycle volume separately.
- **Offline operation:** No external packages, internet connection, or remote API required.

### 2. Getting started

**Requirements:** Python 3.10 or newer and a modern web browser.

**Windows — one-click launch**

1. Extract the entire project ZIP file.
2. Open the extracted project folder.
3. Double-click `START_WINDOWS.bat`.
4. The game opens in your browser at [http://127.0.0.1:8765](http://127.0.0.1:8765).
5. Keep the Python server window open while playing.

**Alternatively, run from the project folder:**

```bash
python server.py
```

Do not open `index.html` directly; the interface needs the local Python backend.

**Run the algorithms without launching the game:**

```bash
python section_algorithms.py
```

**Run the automated tests:**

```bash
python -m unittest -v
```

### 3. How to play

1. Start a new shift in Benha at 08:00.
2. Choose one of the available delivery orders. Each offer displays its reward, estimated travel time, priority, and expected expenses.
3. Drive to the destination and complete the delivery.
4. Unlock new orders as previous orders are delivered.
5. Complete all deliveries and review your final time, earnings, and costs.
6. Select an AI algorithm or open the AI lab to compare how the search methods solve the same shift.

| Control | Action |
|---|---|
| `A` / ← | Change to the left lane |
| `D` / → | Change to the right lane |
| `W` / ↑ | Accelerate (hold) |
| `S` / ↓ | Brake (hold) |
| `H` / Space | Horn |

On-screen buttons are also available. Vehicles move at different speeds; contact with a vehicle causes temporary slowdown and a collision count. The AI driving controller selects less congested lanes and adjusts speed.

The driving simulation uses a simplified **2.5D three-lane road**, not a full 3D physics engine. Driving speed and collisions affect real play duration and driving statistics, but do not change the academic travel costs or calculated earnings. This separation keeps the search comparison fair.

The playlist remains local to the browser session; music files are not uploaded, and no commercial recordings are bundled. Turn off fast mode to watch a longer AI driving sequence.

### 4. Project structure

```text
TAYAR/
├── START_WINDOWS.bat       # One-click Windows launcher
├── server.py               # Local HTTP server and JSON API
├── engine.py               # Environment, states, actions, costs, heuristic
├── section_algorithms.py   # UCS, Greedy Best-First and A* implementations
├── algorithms/
│   ├── __init__.py         # Python package definition
│   └── common.py           # Shared search result formatting
├── index.html              # Game screens and UI structure
├── style.css               # Styling and responsive layout
├── art.js                  # Scenes, traffic and driving logic
├── game.js                 # Game controller, audio, map and AI lab
├── test_engine.py           # Automated correctness tests
├── DAY1_RESULTS.csv         # Full 20-order benchmark
├── DEMO_RESULTS.csv         # Fixed 6-order benchmark
└── README.md                # Project documentation
```

**Start with [`section_algorithms.py`](section_algorithms.py) for the academic discussion.** It contains the actual implementations used by the game, not separate illustrative pseudocode. [`engine.py`](engine.py) defines the delivery problem and calls the selected algorithm. The server exposes the `/api/shift`, `/api/move`, and `/api/compare` endpoints and validates delivery actions.

### 5. AI problem formulation

The delivery task is modeled as a deterministic single-agent state-space search problem, related to a constrained open traveling-salesperson problem.

| Component | Representation |
|---|---|
| Agent | Delivery rider |
| Environment | Weighted graph of simulated Egyptian locations |
| State | `(mask, location)` |
| Initial state | `State(mask=0, location=0)` — Benha, no deliveries completed |
| Actions | Select any of the first three undelivered orders in the dispatch list |
| Transition | Set the delivered order's bit and move to its destination |
| Goal | All orders delivered: `mask == (1 << size) - 1` |
| Step cost | Simulated travel minutes + fuel expense + late penalty |
| Solution | A legal sequence of orders that reaches the goal |

A state includes both the current location and the set of delivered orders. Two visits to the same location with different delivered-order sets are not the same state.

The graph is generated implicitly: `env.legal_actions(node)` provides the available actions and `env.transition(node, action)` produces a successor state and journey cost. This replaces a predefined adjacency dictionary and avoids constructing every possible state in advance.

Each path entry is a tuple:

```python
(state, step_cost, order_id)
```

The initial path contains `(start, 0, None)`. The visited collection is a Python set, allowing efficient state membership checks.

### 6. Cost function and objectives

For each delivery:

```text
Fuel = ceil(travel_minutes / 5)
Late penalty = order penalty if travel_minutes > SLA, otherwise 0
Net profit = reward - fuel - late penalty
Step cost = travel_minutes + fuel + late penalty
g(n) = sum of step costs from the initial state to n
```

SLA is the allowed travel time starting when an order is accepted, not a deadline for the entire shift.

| Objective | Cost minimized |
|---|---|
| Balanced (default) | Travel minutes + fuel + late penalties |
| Fastest route | Travel minutes |
| Maximum net profit | Fuel + late penalties |

Every completed route delivers the same set of orders, so total revenue is fixed within a shift. Minimizing expenses therefore maximizes net profit. The balanced objective assigns one cost point to each minute and each Egyptian pound of expense; it is a design choice, not a physical unit or monetary conversion.

All three algorithms use the **same balanced cost function** in the principal comparison. The lab also computes separate fastest-route and maximum-profit solutions. Locations, journey times, and prices are simulated and are not real GPS routing data.

### 7. Search algorithms

The implementations in `section_algorithms.py` use the practical-session approach: a queue of paths, `queue.sort()`, `queue.pop(0)`, a visited set, `path.copy()`, and `append()`.

| Algorithm | Priority | Optimal in this model? |
|---|---|---|
| Uniform-Cost Search (UCS) | `g(n)` | Yes |
| Greedy Best-First Search | `h(n)` | Not guaranteed |
| A* Search | `g(n) + h(n)` | Yes |

**UCS**

Expands the state with the lowest accumulated cost, using only the actual cost so far.

```python
queue.sort(key=path_cost)
path = queue.pop(0)
```

**Greedy Best-First Search**

Expands the state with the lowest estimated remaining cost. It ignores the cost already incurred when ordering the queue.

```python
queue.sort(key=lambda path: path_h_cost(path, env, objective))
path = queue.pop(0)
```

**A\* Search**

Uses both the accumulated cost and the estimated remaining cost.

```python
queue.sort(key=lambda path: path_f_cost(path, env, objective))
path = queue.pop(0)
```

**Heuristic: h(n)**

For every undelivered order, the heuristic finds the cheapest incoming transition from the current location or another undelivered destination, then sums these minimum costs. It relaxes the dispatch-order restrictions, so it cannot overestimate the remaining optimal cost.

The heuristic is **admissible** and **consistent** in this model: after a delivery, the remaining predecessor sets can only shrink, and the removed order's minimum incoming cost cannot exceed the actual transition cost. Thus `h(parent) <= step_cost + h(child)`, with `h(goal) = 0`. Closing states when they are removed from the queue is therefore safe for UCS and A* under these assumptions.

All three algorithms are complete in this finite, reachable search space. UCS and A* guarantee optimal cost; Greedy does not. A sorted list is used for educational readability, although a heap-based queue is generally more efficient for larger inputs.

### 8. AI lab and benchmark results

The fixed demonstration shift includes Obour, Giza, Talbiya, Tanta, Hosary, and Heliopolis. It was selected intentionally to illustrate three distinct legal routes and the difference between search strategy and solution quality.

**Fixed 6-order demonstration**

| Metric | UCS | Greedy | A* |
|---|---:|---:|---:|
| Travel time (min) | 425 | 460 | 425 |
| Net profit (EGP) | 430 | 398 | 430 |
| Balanced cost | **615** | 682 | **615** |
| Expanded | 74 | **6** | 26 |
| Generated | 146 | **16** | 67 |
| Peak queue | 54 | **10** | 41 |

**Full 20-order shift — Day 1**

| Metric | UCS | Greedy | A* |
|---|---:|---:|---:|
| Travel time (min) | **730** | 910 | **730** |
| Net profit (EGP) | **2,034** | 1,868 | **2,034** |
| Balanced cost | **956** | 1,302 | **956** |
| Expanded | 2,636 | **25** | 570 |
| Generated | 5,014 | **73** | 1,357 |
| Peak queue | 1,421 | **48** | 605 |

See [DEMO_RESULTS.csv](DEMO_RESULTS.csv) and [DAY1_RESULTS.csv](DAY1_RESULTS.csv) for the recorded routes, objectives, and runtime measurements.

**What do the metrics mean?**

| Metric | Definition |
|---|---|
| Expanded nodes | Non-goal states removed from the queue and expanded |
| Generated | Number of queue insertions, including the initial state and duplicate entries |
| Peak queue | Maximum number of entries waiting in the queue at any point |
| Runtime (ms) | Actual search execution time, including queue sorting, heuristic computation and trace logging |
| Trace | First 12 expansions, showing location, delivered count, g, h and priority |

UCS does not compute h during its search, so the lab displays a dash for its heuristic value. Runtime depends on the device and is distinct from simulated travel time.

**Conclusion:** UCS and A* tie on optimal cost. A* explores about 65% fewer states than UCS in the fixed demonstration and about 78% fewer in the full shift. Greedy explores fewer states in both recorded runs but returns a higher-cost route. These are results for the specified scenarios, not evidence that one algorithm is always faster or better.

### 9. Discussion questions

- **Why do UCS and A* have the same optimal cost?** Both guarantee optimality here. Different routes can tie on the minimum cost.
- **Why can Greedy return a worse solution?** It orders states by h alone instead of considering the accumulated cost.
- **Why not BFS?** Different actions have different costs. BFS minimizes depth, not weighted path cost.
- **Why use a bitmask?** It compactly represents delivered orders and allows equivalent states to be recognized.
- **Why does manual driving not change search costs?** The driving simulation is separated from the academic optimization model to keep comparisons reproducible.
- **Where are the algorithms actually called?** In `engine.py`, through `ALGORITHMS[algorithm](self, State(), objective)`.

---

## Arabic

[🇬🇧 Back to English](#english)

### ١. اللعبة فيها إيه؟

- **استوري مصرية:** بتبدأ مع عريس الجنة في البيت، وبعدها ينزل يشتغل مندوب توصيل.
- **لعب يدوي:** بتختار أوردر من التلاتة المتاحين، وتسوق المكنة وتروح مناطق مختلفة.
- **سواقة:** بنزين وفرامل وكلاكس، وتغيير حارات وتفادي عربيات متحركة. فيه عداد للتجاوزات والاحتكاكات.
- **AI Autopilot:** بتسيب الخوارزمية تختار ترتيب الأوردرات، ومنطق سواقة منفصل بيتعامل مع العربيات والحارات.
- **خريطة ودفتر حسابات:** تعرف مكانك، والأوردرات اللي خلصت، والوقت، والأجرة، والبنزين، والخصومات، وصافي المكسب.
- **معمل الخوارزميات:** بنقارن جودة الحل والوقت والفلوس وعدد الحالات وحجم الطابور وزمن التنفيذ.
- **وضعين:** وردية عادية بـ20 أوردر، ووضع مناقشة ثابت بـ6 أوردرات.
- **راديو وصوت:** تقدر تضيف أكتر من أغنية وتقلب بينهم وتتحكم في صوت المكنة والراديو كل واحد لوحده.
- **بتشتغل أوفلاين:** مش محتاجة إنترنت أو تنزيل مكتبات إضافية.

### ٢. أشغل المشروع إزاي؟

لازم يكون عندك Python 3.10 أو أحدث ومتصفح حديث.

1. فك ضغط الملف كله.
2. افتح فولدر المشروع.
3. دوس مرتين على `START_WINDOWS.bat`.
4. اللعبة هتفتح في المتصفح على [http://127.0.0.1:8765](http://127.0.0.1:8765).
5. سيب نافذة البايثون مفتوحة طول ما أنت بتلعب.

لو هتشغل من الـTerminal، افتحه جوه فولدر المشروع واكتب:

```bash
python server.py
```

متفتحش ملف `index.html` لوحده، عشان اللعبة محتاجة سيرفر Python المحلي.

لو عايز تجرب كود الخوارزميات بس:

```bash
python section_algorithms.py
```

ولو عايز تختبر صحة المحرك:

```bash
python -m unittest -v
```

### ٣. طريقة اللعب والتحكم

بتبدأ الساعة 8 الصبح من بنها، وبتختار أوردر من الأوردرات المتاحة. كل أوردر ليه أجرة ووقت متوقع وأولوية ومصاريف. لما توصله، مكانك بيتغير وبيتفتحلك أوردر جديد. بعد ما تخلص الوردية، تقدر تشوف النتيجة أو تقارنها بنتائج الـAI.

| الزرار | بيعمل إيه؟ |
|---|---|
| `A` / ← | تتحرك حارة شمال |
| `D` / → | تتحرك حارة يمين |
| `W` / ↑ | تزود البنزين (دوس باستمرار) |
| `S` / ↓ | تفرمل (دوس باستمرار) |
| `H` / Space | تضرب كلاكس |

تقدر كمان تستخدم الأزرار اللي على الشاشة. العربيات بتتحرك بسرعات مختلفة، ولو حصل احتكاك، المكنة بتهدي مؤقتًا والعداد بيتحدث. لما الـAI يسوق بيختار الحارة الأقل زحمة ويتحكم في السرعة، ولو قفلت وضع العرض السريع هتشوف مشوار أطول.

السواقة 2.5D مبسطة بتلات حارات، مش محرك فيزياء 3D كامل. سرعتك واحتكاكاتك بتأثر على مدة اللعب الحقيقية وإحصائيات السواقة، لكن مش بنغير بيها وقت التوصيل والمكسب الأكاديميين؛ عشان مقارنة الخوارزميات تفضل عادلة.

تقدر تختار كذا أغنية مرة واحدة أو تضيفهم واحدة واحدة، وتقلب بينهم بالسابق والتالي. الأغاني بتفضل محلية في جلسة المتصفح، ومفيش أغاني تجارية متضمنة في المشروع.

### ٤. كل فايل بيعمل إيه؟

| الملف | وظيفته |
|---|---|
| [`section_algorithms.py`](section_algorithms.py) | أهم فايل للمناقشة: الـImplementation الحقيقي لـUCS وGreedy وA*. |
| [`engine.py`](engine.py) | تعريف الأوردرات والـState والـEnvironment والـActions والـCost والـHeuristic وتقييم المسارات. |
| `algorithms/common.py` | تنسيق نتائج الخوارزميات والإحصائيات المشتركة. |
| `algorithms/__init__.py` | تعريف حزمة Python. |
| `server.py` | السيرفر المحلي اللي بيربط الواجهة بالبايثون ويتأكد إن الحركات قانونية. |
| `index.html` / `style.css` | هيكل شاشات اللعبة والتصميم. |
| `art.js` | رسومات الأوضة والطريق والمناطق والمكنة، ومنطق السواقة والعربيات. |
| `game.js` | التحكم في اللعب والورديات والخريطة والصوت والـAI Lab. |
| `test_engine.py` | اختبارات صحة البحث، ومنها المقارنة بالـBrute Force. |
| `DEMO_RESULTS.csv` / `DAY1_RESULTS.csv` | نتائج تشغيل الخوارزميات الفعلية. |
| `START_WINDOWS.bat` | تشغيل اللعبة بضغطة واحدة. |

### ٥. إحنا ممثلين مشكلة الـAI إزاي؟

- **Agent:** عريس الجنة، مندوب التوصيل.
- **Environment:** شبكة مناطق مصرية بأوزان بتعبر عن تكلفة التنقل.
- **State:** عبارة عن `(mask, location)`. الـmask بيمثل الأوردرات اللي اتسلّمت، والـlocation هو مكاننا الحالي.
- **Initial State:** بنها، ولسه ولا أوردر اتسلّم.
- **Actions:** تختار من أول 3 أوردرات لسه متسلّموش في قائمة التوزيع.
- **Transition:** نضيف الـbit بتاع الأوردر اللي اتسلّم وننقل الموقع للمنطقة الجديدة.
- **Goal:** كل الأوردرات تكون اتسلّمت: `mask == (1 << size) - 1`.

مش كفاية نخزن اسم المنطقة بس، لإن لو وصلت الجيزة بعد ما سلمت أوردرين، دي حالة مختلفة عن إنك وصلت الجيزة بعد ما سلمت 5 أوردرات.

بدل ما نكتب Graph ضخم يدوي، بنجيب الحركات المتاحة بـ`env.legal_actions(node)` وبنولد الحالات الجديدة بـ`env.transition(node, action)`. دي نفس فكرة `graph.get()` في السكشن، بس الجيران بيتحسبوا وقت البحث.

كل عنصر في الـpath عبارة عن `(state, step_cost, order_id)`، وأول عنصر `(start, 0, None)`. والـvisited عبارة عن set بدل list عشان التحقق من الحالة يبقى أسرع.

### ٦. الـCost بيتحسب إزاي؟

لكل مشوار، تكلفة البنزين بتساوي تقريب عدد دقائق المشوار مقسوم على 5 لفوق، ولو وقت التوصيل عدّى الـSLA بيتحسب خصم التأخير. الـSLA هي مهلة المشوار من ساعة قبول الأوردر، مش deadline للوردية كلها.

```text
Net Profit = Reward - Fuel - Late Penalty
Step Cost = Travel Minutes + Fuel + Late Penalty
g(n) = Sum of Step Costs
```

يعني الـg مش الفلوس اللي كسبناها، ومش عدد الأوردرات. دي **التكلفة التراكمية من البداية لحد الحالة الحالية**. في الهدف المتوازن اعتبرنا كل دقيقة وكل جنيه مصروف نقطة تكلفة، وده قرار تصميم للعبة.

| الهدف | الخوارزمية بتحاول تقلل إيه؟ |
|---|---|
| Balanced | الوقت + البنزين + خصم التأخير |
| Fastest Route | الوقت بس |
| Maximum Profit | البنزين + خصم التأخير |

ليه تقليل المصاريف معناه زيادة المكسب؟ لإن كل المسارات هتسلم نفس الأوردرات، فإجمالي الأجرة ثابت. الفرق في تكلفة البنزين والخصومات.

التلات خوارزميات بيشتغلوا بنفس الـBalanced Cost في المقارنة الأساسية، ومعمل الـAI بيحسب برضه أسرع مسار وأعلى صافي ربح بشكل منفصل. المناطق والأوقات والأسعار هنا محاكاة تعليمية، مش GPS حقيقي.

### ٧. الخوارزميات اللي طبقناها

| الخوارزمية | الـPriority | بتضمن أقل تكلفة هنا؟ |
|---|---|---|
| UCS | `g(n)` | أيوه |
| Greedy Best-First | `h(n)` | مش مضمون |
| A* | `g(n) + h(n)` | أيوه |

الـImplementation في `section_algorithms.py` هو نفس الكود اللي اللعبة بتستخدمه فعلًا، ومكتوب قريب جدًا من طريقة السكشن باستخدام queue من paths وsort وpop وvisited وcopy وappend.

**UCS:** بترتب الطابور على أقل تكلفة اتدفعت بالفعل.

```python
queue.sort(key=path_cost)
```

**Greedy:** بترتب الطابور على أقل تقدير لتكلفة الأوردرات اللي لسه متبقية، من غير ما تدخل تكلفة الماضي في الـPriority.

```python
queue.sort(key=lambda path: path_h_cost(path, env, objective))
```

**A\*:** بتجمع تكلفة اللي فات مع تقدير تكلفة اللي باقي.

```python
queue.sort(key=lambda path: path_f_cost(path, env, objective))
```

**طب الـHeuristic أو h(n) بنحسبها إزاي؟**

لكل أوردر باقي، بنحسب أرخص تكلفة ممكنة للوصول ليه من مكاننا الحالي أو من أي منطقة تانية لسه متسلّمتش، وبنجمع القيم دي. بنتجاهل قيود ترتيب فتح الأوردرات أثناء التقدير، فـh مش هتكون أكبر من التكلفة المثلى الحقيقية للباقي؛ عشان كده هي admissible.

وهي consistent كمان: بعد التوصيل، قواعد التقدير بتقلل مجموعة الأماكن اللي ممكن نوصل منها للأوردرات الباقية. أقل تكلفة تقديرية للأوردر اللي اخترناه مش هتزيد على تكلفة التوصيل الفعلية بتاعته. بالتالي `h(parent) <= step_cost + h(child)`، وعند الهدف `h(goal) = 0`.

عشان كده ينفع نضيف الحالة للـvisited لما نسحبها من الطابور في UCS وA* في النموذج ده. التلاتة بيقدروا يوصلوا لحل في فضاء الحالات المحدود بتاعنا، لكن Greedy مش بتضمن الحل الأمثل. استخدمنا list مع sort عشان الكود يبقى سهل في المناقشة، رغم إن الـheap أكفأ عادةً في المسائل الكبيرة.

### ٨. وضع المناقشة ونتائج المقارنة

اخترنا سيناريو ثابت بـ6 أوردرات للمناقشة: العبور، الجيزة، الطالبية، طنطا، الحصري، ومصر الجديدة. اخترناه عشان يوضح فرق طريقة البحث والمسارات، ومغيرناش التكلفة أو القواعد بين الخوارزميات.

**نتائج الـ6 أوردرات**

| المقياس | UCS | Greedy | A* |
|---|---:|---:|---:|
| وقت التوصيل بالدقايق | 425 | 460 | 425 |
| صافي المكسب بالجنيه | 430 | 398 | 430 |
| التكلفة المتوازنة | **615** | 682 | **615** |
| Expanded | 74 | **6** | 26 |
| Generated | 146 | **16** | 67 |
| Peak queue | 54 | **10** | 41 |

**نتائج الـ20 أوردر في اليوم الأول**

| المقياس | UCS | Greedy | A* |
|---|---:|---:|---:|
| وقت التوصيل بالدقايق | **730** | 910 | **730** |
| صافي المكسب بالجنيه | **2,034** | 1,868 | **2,034** |
| التكلفة المتوازنة | **956** | 1,302 | **956** |
| Expanded | 2,636 | **25** | 570 |
| Generated | 5,014 | **73** | 1,357 |
| Peak queue | 1,421 | **48** | 605 |

مسار كل خوارزمية وزمن حسابها موجودين في [DEMO_RESULTS.csv](DEMO_RESULTS.csv) و[DAY1_RESULTS.csv](DAY1_RESULTS.csv).

| المصطلح | معناه بالمصري |
|---|---|
| Expanded | عدد الحالات اللي طلعناها من الطابور وولدنا منها اختيارات جديدة، من غير ما نحسب الهدف نفسه. |
| Generated | عدد الإدخالات في الطابور، بما فيها البداية والتكرارات. |
| Peak queue | أكبر عدد عناصر كانت موجودة في الطابور في نفس اللحظة. |
| Runtime (ms) | الوقت الحقيقي اللي الكمبيوتر خده في حساب الحل، بالملي ثانية، بما فيه الترتيب والـheuristic وتسجيل الـtrace. |
| Trace | أول 12 حالة اتوسّع فيها البحث، بقيم g وh والـPriority والموقع وعدد الأوردرات المتسلّمة. |

خلي بالك، UCS مش بتحسب h أثناء البحث، عشان كده بيظهر مكانها شرطة في المعمل. وزمن التنفيذ بيتغير حسب الجهاز، ومش هو وقت التوصيل اللي جوه اللعبة.

**مين الفايز؟** UCS وA* وصلوا لنفس أقل تكلفة في التجربتين، لكن A* استكشفت حالات أقل من UCS بحوالي 65% في وضع المناقشة و78% في الوردية الكاملة. Greedy استكشفت حالات أقل منهم، لكن الحل بتاعها أغلى في التجربتين دول. ده مش معناه إن A* دايمًا الأسرع أو إن Greedy دايمًا الأسوأ.

### ٩. أسئلة ممكن المعيدة تسألها

- **ليه UCS وA* جابوا نفس الـCost؟** لإن الاتنين بيضمنوا أقل تكلفة هنا، وممكن يكون فيه أكتر من مسار ليه نفس أقل تكلفة.
- **ليه Greedy ممكن تجيب حل مش أمثل؟** لإنها بترتب على h بس وبتتجاهل تكلفة الماضي في الـPriority.
- **ليه مستخدمناش BFS؟** لإن تكلفة الأفعال مش متساوية؛ BFS بتقلل عدد الخطوات مش مجموع التكلفة.
- **ليه استخدمنا Bitmask؟** عشان نمثل الأوردرات المتسلّمة في رقم واحد ونميّز الحالات المتكررة.
- **ليه الخبط في العربيات مش بيغير التكلفة الأكاديمية؟** عشان فصلنا السواقة عن مشكلة ترتيب الأوردرات والمقارنة تبقى عادلة وقابلة للتكرار.
- **فين كود الخوارزميات؟** في `section_algorithms.py`، والـ`engine.py` بيستدعي الخوارزمية المختارة من `ALGORITHMS[algorithm](self, State(), objective)`.

---

**Made for the Artificial Intelligence course — Benha National University, 2026/2027.**

TAYAR is an independent educational simulation. It is not an official delivery service.

[↑ Back to English](#english) · [↑ ارجع للعربي](#arabic)
