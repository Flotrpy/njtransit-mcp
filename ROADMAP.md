# Feature backlog

One small feature a day. Take the first unchecked item, build it, tick it here,
and log it in CHANGELOG.md. Keep each one to roughly an hour of work: a new
tool, a new option on an existing tool, or a clear improvement to an answer.
Add new ideas at the bottom.

- [x] `last_train` (Nov 18): the last direct train tonight from A to B (uses the full board in `boardWithStops`).
- [x] `plan_trip` with transfers (Nov 19): when there's no one-seat ride, try two-leg trips via Secaucus (SE) or Newark Penn (NP), with the connection time.
- [x] `train_status` crowding by car (Nov 20): use CAPACITY → SECTIONS → CARS to say which end of the train is emptiest.
- [x] `my_commute` (Nov 21): env vars `COMMUTE_HOME` / `COMMUTE_AWAY` (or `COMMUTE_SCHOOL`) (station names); one call shows the next trains both ways.
- [x] `leave_by` (Nov 22): given a train and minutes of walking/driving to the station, say when to leave (Eastern time).
- [x] `next_departures` option `direction` (Nov 23) ("to New York" / "away from New York"), using the DIRECTION field.
- [x] `next_departures` option `njt_only` (Nov 24) to hide Amtrak trains on shared stations.
- [x] `trains_near` (Nov 25): given a latitude/longitude, list trains moving nearby (getVehicleData; sample data needs positions too).
- [x] `elevator_status` (Nov 26): elevator, escalator and accessibility alerts for a station or system-wide.
- [x] MCP prompt `commute_briefing` (Nov 27): a ready-made prompt that calls my_commute and service_alerts for a short summary.
- [x] `list_lines` (Nov 28): every line with its nicknames and route, a line's stations from today's boards, or the lines at a station.
- [x] Resource template `njt://station/{code}` (Nov 29): station name, lines leaving now, and current alerts as an MCP resource.
- [x] `delay_report` (Nov 30): how late each line is running right now, from the boards at NY, SE, NP, TR and HB.
- [x] `server_status` (Dec 1): data mode, cache hit rate, tokens used today, and whether the last NJ Transit call worked.
- [x] Hoboken-side sample data (Dec 2): Main, Bergen County, Montclair-Boonton and Raritan Valley lines in `mock.ts`.
- [x] Holiday and weekend note (Dec 3): answers on weekends and major holidays say NJ Transit runs fewer trains that day.
- [x] Skip Amtrak by default in `plan_trip`, `last_train`, `leave_by` and `my_commute` (Dec 4), with an `include_amtrak` option.
- [x] MCP prompt `last_train_home` (Dec 5): last train tonight from where you are to your home station, with a backup and alerts.
- [x] `train_status` shows the next stop and how many minutes until it gets there (Dec 6), plus stops left and when it reaches the end.
- [ ] `plan_trip` option `arrive_by`: pick trains that get you there by a given time (Eastern), latest departure first.
- [ ] `trains_near` option `station`: use a station's location instead of latitude/longitude.
- [ ] `server_status` breaks cache use down by kind of call (boards, stops, alerts, vehicles).
