# Changelog

## 0.1.19 (Dec 6, 2026)
- `train_status` now opens with the next stop and how many minutes away it is, then when the train reaches its last stop and how many stops are left. A train that hasn't left yet says how soon it leaves. New fields: `nextStopCode`, `nextStopTime`, `minutesToNextStop`, `stopsLeft`, `minutesToEnd`.

## 0.1.18 (Dec 5, 2026)
- New MCP prompt `last_train_home`: pick it in your client and give the station you're at. It finds the last train home tonight, a backup, a trip with one change if no direct train is left, and any alerts at your station. Uses COMMUTE_HOME when you don't name a home station.

## 0.1.17 (Dec 4, 2026)
- `plan_trip`, `my_commute`, `last_train` and `leave_by` now leave out Amtrak trains by default, since NJ Transit tickets aren't valid on most of them. Set `include_amtrak` to see them again. Trips with a change skip Amtrak too.

## 0.1.16 (Dec 3, 2026)
- Answers now add a one-line heads-up on Saturdays, Sundays and major holidays (New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving, Christmas) that NJ Transit runs a weekend or holiday schedule with fewer trains. Uses the Eastern date.

## 0.1.15 (Dec 2, 2026)
- Sample data now has the Main, Bergen County and Montclair-Boonton lines from Hoboken, and the Raritan Valley Line from Newark Penn, so `list_lines`, `delay_report` and the rest work for those lines without an NJ Transit account.

## 0.1.14 (Dec 1, 2026)
- New tool `server_status`: checks the connector itself. Shows live or sample data, NJ Transit tokens used today out of 4, how often answers came from cache, and whether the last call to NJ Transit worked. It never calls NJ Transit, so it can't use up the daily limit.

## 0.1.13 (Nov 30, 2026)
- New tool `delay_report`: how late each NJ Transit line is running right now, from the boards at New York Penn, Secaucus, Newark Penn, Trenton and Hoboken. Counts each train once, skips Amtrak, and lists lines with cancellations or the most late trains first. Takes an optional line.

## 0.1.12 (Nov 29, 2026)
- First MCP resource template, `njt://station/{code}`: a station's name, the lines leaving it now and its current alerts, as JSON a client can attach to a chat. Works with a 2-letter code or a station name.
- The server now answers `resources/templates/list` and `resources/read`, and advertises resources when it starts up.

## 0.1.11 (Nov 28, 2026)
- New tool `list_lines`: every NJ Transit rail line with its short name, nicknames and where it runs. Give a line to see the stations its trains are stopping at today, or a station to see which lines are leaving it now.

## 0.1.10 (Nov 27, 2026)
- First MCP prompt, `commute_briefing`: pick it in your client for a short summary of your next trains, a backup, and any alerts on your stations. Takes optional home and away stations, or uses COMMUTE_HOME and COMMUTE_AWAY.
- The server now answers `prompts/get` and advertises prompts when it starts up.

## 0.1.9 (Nov 26, 2026)
- New tool `elevator_status`: elevator, escalator and other accessibility alerts for one station or every station, newest first. Says plainly when none are posted, since NJ Transit doesn't post every outage.
- `service_alerts` and `elevator_status` share one alert reader (newest first, repeats removed).

## 0.1.8 (Nov 25, 2026)
- New tool `trains_near`: trains moving near a latitude and longitude right now, closest first, with distance, direction, next stop and delay (NJ Transit's getVehicleData, cached 30 seconds).
- Sample trains now have positions between their stops, so the tool works without an account.

## 0.1.7 (Nov 24, 2026)
- `next_departures` takes `njt_only` to hide Amtrak trains at stations NJ Transit shares with Amtrak (spotted by line name, line code or an "A" train number).
- Sample data now includes hourly Amtrak trains between New York, Newark Penn and Trenton, like the real shared boards.

## 0.1.6 (Nov 23, 2026)
- `next_departures` takes `direction`: only trains toward New York (or Hoboken), or only trains away from it. Uses NJ Transit's direction when it sends one, otherwise the destination and the train's remaining stops. Plain words like "inbound" or "away from New York" work too.

## 0.1.5 (Nov 22, 2026)
- New tool `leave_by`: what time to leave to catch a train, from minutes to the station plus a few spare minutes (default 3). Give a train number, or a destination to get the next direct train you can still make and a backup. Uses expected times, so delays move the leave time, and says plainly when it's too late.

## 0.1.4 (Nov 21, 2026)
- New tool `my_commute`: the next trains both ways between a saved home station and a saved destination (`COMMUTE_HOME`, `COMMUTE_AWAY`; `COMMUTE_SCHOOL` or `COMMUTE_WORK` also work), or any two stations passed in. The trip away from home comes first in the morning and the trip home first after noon. Uses one-change trips when no direct train runs.
- `plan_trip` and `my_commute` share one planner.

## 0.1.3 (Nov 20, 2026)
- `train_status` now says which end of the train is emptiest (front, middle or back), the two emptiest cars counted from the front, and which cars have restrooms, when NJ Transit reports per-car counts. Sample trains have 8 cars with made-up counts.

## 0.1.2 (Nov 19, 2026)
- `plan_trip` now plans trips with one change when no train goes all the way: it tries Secaucus (SE) and Newark Penn (NP), allows at least 5 and 4 minutes to change, skips cancelled trains and waits over an hour, and shows the soonest arrivals first with the connection time.

## 0.1.1 (Nov 18, 2026)
- New tool `last_train`: the last direct train tonight between two stations (service day ends 3 AM Eastern), with two earlier backups, skipping cancelled trains, and a note when NJ Transit's board doesn't reach late enough yet.
- `plan_trip` and `last_train` now share one trip finder.

## 0.1.0 (Nov 18, 2026)
- First version: next_departures, plan_trip, train_status, service_alerts, find_station.
- Sample-data mode, NJ Transit RailData client with token caching, Cloudflare Workers and Node entry points.
- 29 tests; checked end to end with the official MCP SDK client on Node and on Cloudflare's local runtime.
