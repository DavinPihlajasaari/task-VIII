# Graph Report - task-VIII  (2026-12-12)

## Corpus Check
- 61 files · ~138,321 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .eot 6, .woff 6, (none) 2)

## Summary
- 313 nodes · 293 edges · 51 communities (7 shown, 44 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ccd3207`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- time-data-input.test.js
- steps
- prettify.js
- Functions
- package.json
- temperature.test.js
- basicMathUtils.js
- pathObjectUtils.js
- README.md

## God Nodes (most connected - your core abstractions)
1. `Functions` - 7 edges
2. `L()` - 6 edges
3. `steps` - 6 edges
4. `jest` - 5 edges
5. `with` - 5 edges
6. `D()` - 4 edges
7. `e()` - 4 edges
8. `h()` - 4 edges
9. `M()` - 4 edges
10. `x()` - 4 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (51 total, 44 thin omitted)

### Community 0 - "time-data-input.test.js"
Cohesion: 0.10
Nodes (6): toNumber(), hoursToMinutes(), secondsToMinutes(), roundTo(), bytesToMB(), isNumber()

### Community 1 - "steps"
Cohesion: 0.09
Nodes (22): runs-on, steps, strategy, jobs, build, node-version, name, on (+14 more)

### Community 2 - "prettify.js"
Cohesion: 0.18
Nodes (17): B(), C(), D(), e(), h(), b(), E(), L() (+9 more)

### Community 3 - "Functions"
Cohesion: 0.14
Nodes (13): Arrays, Collections, Conversion, Dates, Functions, JavaScript Utility Library, Logic, Math (+5 more)

### Community 4 - "package.json"
Cohesion: 0.13
Nodes (15): description, devDependencies, jest@^29.7.0, jest, collectCoverageFrom, coverageReporters, testMatch, transform (+7 more)

### Community 5 - "temperature.test.js"
Cohesion: 0.48
Nodes (4): celsiusToFahrenheit(), celsiusToKelvin(), fahrenheitToCelsius(), kelvinToCelsius()

### Community 6 - "basicMathUtils.js"
Cohesion: 0.60
Nodes (4): add(), divide(), multiply(), subtract()

## Knowledge Gaps
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Should `time-data-input.test.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `Functions` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._