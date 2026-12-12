# Graph Report - task-VIII  (2026-12-12)

## Corpus Check
- 60 files · ~138,314 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .eot 6, .woff 6, (none) 2)

## Summary
- 312 nodes · 293 edges · 50 communities (7 shown, 43 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ba41581c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- README.md
- time-data-input.test.js
- steps
- prettify.js
- package.json
- Functions
- temperature.test.js
- basicMathUtils.js
- pathObjectUtils.js

## God Nodes (most connected - your core abstractions)
1. `Functions` - 7 edges
2. `steps` - 6 edges
3. `L()` - 6 edges
4. `with` - 5 edges
5. `jest` - 5 edges
6. `build` - 4 edges
7. `h()` - 4 edges
8. `M()` - 4 edges
9. `x()` - 4 edges
10. `e()` - 4 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (50 total, 43 thin omitted)

### Community 1 - "time-data-input.test.js"
Cohesion: 0.10
Nodes (6): toNumber(), hoursToMinutes(), secondsToMinutes(), roundTo(), bytesToMB(), isNumber()

### Community 2 - "steps"
Cohesion: 0.09
Nodes (22): runs-on, steps, strategy, jobs, build, node-version, name, on (+14 more)

### Community 3 - "prettify.js"
Cohesion: 0.18
Nodes (17): B(), C(), D(), e(), h(), b(), E(), L() (+9 more)

### Community 4 - "package.json"
Cohesion: 0.13
Nodes (15): description, devDependencies, jest@^29.7.0, jest, collectCoverageFrom, coverageReporters, testMatch, transform (+7 more)

### Community 5 - "Functions"
Cohesion: 0.14
Nodes (13): Arrays, Collections, Conversion, Dates, Functions, JavaScript Utility Library, Logic, Math (+5 more)

### Community 6 - "temperature.test.js"
Cohesion: 0.48
Nodes (4): celsiusToFahrenheit(), celsiusToKelvin(), fahrenheitToCelsius(), kelvinToCelsius()

### Community 7 - "basicMathUtils.js"
Cohesion: 0.60
Nodes (4): add(), divide(), multiply(), subtract()

## Knowledge Gaps
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Should `time-data-input.test.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `Functions` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._