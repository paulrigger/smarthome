# Pi Status
- time: 2026-12-12T13:21:11+01:00
- host: systapi2  (10.0.1.1)
- commit: 079a874
- uptime: up 1 week, 3 days, 19 hours, 9 minutes
- load: 0.16 0.16 0.11
- mem: 
- disk /: 383G/916G (44%)
- temp: temp=50.5'C

## docker ps
```
NAMES                          IMAGE                                                            STATUS                 PORTS
smarthome-app                  smarthome-app:local                                              Up 3 days (healthy)    0.0.0.0:8090->8090/tcp, :::8090->8090/tcp
immich_server                  ghcr.io/immich-app/immich-server:v3                              Up 10 days (healthy)   0.0.0.0:2283->2283/tcp, :::2283->2283/tcp
immich_machine_learning        ghcr.io/immich-app/immich-machine-learning:v3                    Up 10 days (healthy)   
immich_postgres                ghcr.io/immich-app/postgres:14-vectorchord0.4.3-pgvectors0.2.0   Up 10 days (healthy)   5432/tcp
immich_redis                   valkey/valkey:9                                                  Up 10 days (healthy)   6379/tcp
garmin_mcp_garmin-mcp_1        garmin_mcp_garmin-mcp                                            Up 10 days             127.0.0.1:8000->8000/tcp
influxdb                       influxdb:2.7                                                     Up 3 days              0.0.0.0:8086->8086/tcp, :::8086->8086/tcp
grafana                        grafana/grafana                                                  Up 10 days             0.0.0.0:3000->3000/tcp, :::3000->3000/tcp
mosquitto_docker_mosquitto_1   eclipse-mosquitto:latest                                         Up 10 days             0.0.0.0:1883->1883/tcp, :::1883->1883/tcp, 0.0.0.0:9001->9001/tcp, :::9001->9001/tcp
mynodered                      nodered/node-red                                                 Up 10 days (healthy)   0.0.0.0:1880->1880/tcp, :::1880->1880/tcp
```

## app
```
{"ok":true,"version":"079a874","source":"influx","influx":{"ok":true},"mqtt":{"connected":true,"lastMessage":"2026-12-12T12:21:10.677Z"}}
```
Live-Snapshot (Auszug):
```
{"ts":"2026-12-12T12:21:10.899Z","power":{"pv":2795,"pvRoof":1965,"pvCarport":830,"grid":-506,"battery":-845,"house":1444,"heatpump":0,"wallbox":5,"rest":1439,"solarThermal":5900},"battery":{"soc":36},"heatpump":{"cop":0,"heatOutput":0,"flowTemp":34.1,"dhwTop":51.6,"bufferTop":37.3},"solarThermal":{"collectorTemp":76.7},"outdoorTemp":6.3,"rooms":[{"id":"Wohnzimmer","name":"Wohnzimmer","climate":{"temp":23.7,"hum":46,"co2":982}},{"id":"Gallerie","name":"Galerie","climate":{"temp":23.8,"hum":56,"co2":1064}}],"car":{"soc":54,"range":143,"home":false,"plugged":false},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","power":1134,"energyWh":1387388.829,"run":null},{"id":"freezer","name":"Gefrier­schrank","power":8,"energyWh":6771.213,"run":null},{"id":"backrohr","name":"Backrohr","power":9,"energyWh":null,"run":null},{"id":"geschirrspueler","name":"Geschirr­spüler","power":46,"energyWh":138365.668,"run":null},{"id":"router","name":"Router","power":18,"energyWh":8212.521,"run":null},{"id":"kuehlschrank","name":"Kühl­schrank","power":0,"energyWh":69002.712,"run":null},{"id":"herd","name":"Herd","power":3,"energyWh":null,"run":null},{"id":"washingmachine","name":"Wasch­maschine","power":12,"energyWh":34612.719,"run":{"source":"miele","running":true,"status":"In use","program":"Cottons","phase":"Main wash","remainingMin":159,"elapsedMin":6,"endsAt":"2026-12-12T14:59:51.174Z"}}],"stale":[]}
```
Miele / Live-Aktivitäten (ohne Schlüssel):
```
{"configured":true,"linked":true,"connected":true,"lastEvent":"2026-12-12T12:20:51.174Z","lastError":null,"runs":{"washingmachine":{"source":"miele","running":true,"status":"In use","program":"Cottons","phase":"Main wash","remainingMin":159,"elapsedMin":6,"endsAt":"2026-12-12T14:59:51.174Z"}}}
{"enabled":true,"state":{"geschirrspueler":{"active":true,"endsAt":1797084175587,"startedAt":1797076975587,"highSince":1797076975587,"lastHigh":1797078055597},"washingmachine":{"active":true,"endsAt":1797087577457,"startedAt":1797077665593,"highSince":null,"lastHigh":null}},"log":[{"ts":"2026-12-12T12:15:55.768Z","text":"update washingmachine bis 2026-12-12T14:59:37.457Z"},{"ts":"2026-12-12T12:14:25.830Z","text":"start washingmachine bis 2026-12-12T15:23:24.317Z"},{"ts":"2026-12-12T12:05:55.873Z","text":"start geschirrspueler bis 2026-12-12T14:02:55.587Z"},{"ts":"2026-12-11T16:15:55.327Z","text":"end geschirrspueler"},{"ts":"2026-12-11T15:49:55.214Z","text":"update geschirrspueler bis 2026-12-11T16:04:55.000Z"},{"ts":"2026-12-11T15:35:55.176Z","text":"update geschirrspueler bis 2026-12-11T15:50:54.994Z"},{"ts":"2026-12-11T15:21:55.222Z","text":"update geschirrspueler bis 2026-12-11T15:36:54.986Z"},{"ts":"2026-12-11T13:25:55.257Z","text":"start geschirrspueler bis 2026-12-11T15:22:54.937Z"},{"ts":"2026-12-10T08:42:54.607Z","text":"end geschirrspueler"},{"ts":"2026-12-10T08:20:54.532Z","text":"update geschirrspueler bis 2026-12-10T08:35:54.340Z"},{"ts":"2026-12-10T06:25:24.684Z","text":"start geschirrspueler bis 2026-12-10T08:21:54.297Z"},{"ts":"2026-12-08T18:27:58.252Z","text":"end geschirrspueler"},{"ts":"2026-12-08T18:03:28.102Z","text":"update geschirrspueler bis 2026-12-08T18:18:27.848Z"},{"ts":"2026-12-08T17:49:28.310Z","text":"update geschirrspueler bis 2026-12-08T18:04:
```
Summary heute:
```
{"period":"day","date":"2026-12-12","from":"2026-12-11T23:00:00.000Z","to":"2026-12-12T12:21:11.153Z","end":"2026-12-12T23:00:00.000Z","isCurrent":true,"energy":{"pv":11.478,"pvRoof":5.803,"pvCarport":5.674,"gridImport":14.924,"gridExport":2,"batteryCharge":2.41,"batteryDischarge":0.106,"house":22.097,"heatpump":12.92,"heatpumpHeat":56.545,"wallbox":0.078,"rest":9.099,"solarThermal":2},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","kwh":1.165},{"id":"freezer","name":"Gefrier­schrank","kwh":0.289},{"id":"backrohr","name":"Backrohr","kwh":2.454},{"id":"geschirrspueler","name":"Geschirr­spüler","kwh":0.012},{"id":"router","name":"Router","kwh":0.236},{"id":"kuehlschrank","name":"Kühl­schrank","kwh":0.168},{"id":"herd","name":"Herd","kwh":0.127},{"id":"washingmachine","name":"Wasch­maschine","kwh":0.004}],"kpi":{"selfSufficiency":0.325,"selfConsumption":0.826,"cop":4.38},"missing":[]}
```

## influx
- url: http://10.0.0.1:8086  org: paul  bucket: smarthome  token gesetzt: ja
```
{"name":"influxdb", "message":"ready for queries and writes", "status":"pass", "checks":[], "version": "v2.7.11", "commit": "fbf5d4ab5e"}

```
v1-Kompatibilität (InfluxQL, DBRP-Mapping):
```
{"results":[{"statement_id":0,"series":[{"name":"measurements","columns":["name"],"values":[["Systa"],["Tarif-Data"],["WP"],["battery"],["boltdb_reads_total"],["boltdb_writes_total"],["car"],["climatesensor"],["go_gc_duration_seconds"],["go_goroutines"],["go_info"],["go_memstats_alloc_bytes"],["go_memstats_alloc_bytes_total"],["go_memstats_buck_hash_sys_bytes"],["go_memstats_frees_total"],["go_memstats_gc_sys_bytes"],["go_memstats_heap_alloc_bytes"],["go_memstats_heap_idle_bytes"],["go_memstats_heap_inuse_bytes"],["go_memstats_heap_objects"],["go_memstats_heap_released_bytes"],["go_memstats_heap_sys_bytes"],["go_memstats_last_gc_time_seconds"],["go_memstats_lookups_total"],["go_memstats_mallocs_total"],["go_memstats_mcache_inuse_bytes"],["go_memstats_mcache_sys_bytes"],["go_memstats_mspan_inuse_bytes"],["go_memstats_mspan_sys_bytes"],["go_memstats_next_gc_bytes"],["go_memstats_other_sys_bytes"],["go_memstats_stack_inuse_bytes"],["go_memstats_stack_sys_bytes"],["go_memstats_sys_bytes"],["go_threads"],["http_api_request_duration_seconds"],["http_api_requests_total"],["http_query_request_bytes"],["http_query_request_count"],["http_query_response_bytes"],["http_write_request_bytes"],["http_write_request_count"],["http_write_response_bytes"],["influxdb_buckets_total"],["influxdb_dashboards_total"],["influxdb_info"],["influxdb_organizations_total"],["influxdb_remotes_total"],["influxdb_replications_total"],["influxdb_scrapers_total"],["influxdb_telegrafs_total"],["influxdb_tokens_total"],["influxdb_uptime_seconds"],["influxdb_users_total"],["influxql_service_executing_duration_seconds"],["influxql_service_requests_total"],["powersensor"],["qc_all_active"],["qc_all_duration_seconds"],["qc_compiling_active"],["qc_compiling_duration_seconds"],["qc_executing_active"],["qc_executing_duration_seconds"],["qc_memory_unused_bytes"],["qc_queueing_active"],["qc_queueing_duration_seconds"],["qc_requests_total"],["query_influxdb_source_read_request_duration_seconds"],["service_bucket_
```

## Speicher
```
/media/pi/PortableSSD/influxdb-data -> /var/lib/influxdb2
/var/lib/docker/volumes/61250a636f08f3fff1656b1abfadc442b11a08347b45f24cb549934ab1f180dc/_data -> /etc/influxdb2
/home/pi/influxdb-config/influxdb.yml -> /etc/influxdb2/config.yml

/home/pi/influxdb-config/influxdb.yml: /dev/sda2 ext4   rw,noatime,stripe=8191 | 383G/916G (44%)
/media/pi/PortableSSD/influxdb-data: /dev/sdb1 ext4   rw,relatime,stripe=256 | 367G/916G (43%)
/var/lib/docker/volumes/61250a636f08f3fff1656b1abfadc442b11a08347b45f24cb549934ab1f180dc/_data:  | 
NAME          SIZE TYPE MOUNTPOINT            MODEL
sda         931,5G disk                       WDC WDS100T2B0B
├─sda1        512M part /boot/firmware        
└─sda2        931G part /                     
sdb         931,5G disk                       Portable SSD
└─sdb1      931,5G part /media/pi/PortableSSD 
mmcblk0      58,2G disk                       
├─mmcblk0p1   512M part                       
└─mmcblk0p2  57,7G part                       
Kernel (USB/Platte, letzte 24 h):
```

## Zugriff von außen
- caddy: active
- sites: paulrigger.synology.me, paulrigger.ddnsfree.com;energie.paulrigger.ddnsfree.com;avoir.paulrigger.ddnsfree.com;anlagen.paulrigger.ddnsfree.com
- app-host: https://energie.paulrigger.ddnsfree.com
- DNS zeigt auf aktuelle öffentliche IP: ja
- zertifikat gültig bis: Jan 20 18:21:48 2027 GMT
- https /api/live ohne Login (erwartet 401): 401
- app-login von außen: {"required":true,"ok":false}
- tailscale: online
