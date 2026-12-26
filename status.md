# Pi Status
- time: 2026-12-26T23:11:13+01:00
- host: systapi2  (10.0.1.1)
- commit: 394c1d7
- uptime: up 1 week, 1 day, 11 hours, 32 minutes
- load: 0.15 0.12 0.17
- mem: 
- disk /: 396G/916G (46%)
- temp: temp=47.2'C

## docker ps
```
NAMES                          IMAGE                                                            STATUS                PORTS
e-ink                          deploy-eink                                                      Up 2 hours            127.0.0.1:8095->8095/tcp
smarthome-app                  smarthome-app:local                                              Up 8 days (healthy)   0.0.0.0:8090->8090/tcp, :::8090->8090/tcp
immich_server                  ghcr.io/immich-app/immich-server:v3                              Up 8 days (healthy)   0.0.0.0:2283->2283/tcp, :::2283->2283/tcp
immich_machine_learning        ghcr.io/immich-app/immich-machine-learning:v3                    Up 8 days (healthy)   
immich_postgres                ghcr.io/immich-app/postgres:14-vectorchord0.4.3-pgvectors0.2.0   Up 8 days (healthy)   5432/tcp
immich_redis                   valkey/valkey:9                                                  Up 8 days (healthy)   6379/tcp
garmin_mcp_garmin-mcp_1        garmin_mcp_garmin-mcp                                            Up 8 days             127.0.0.1:8000->8000/tcp
influxdb                       influxdb:2.7                                                     Up 8 days             0.0.0.0:8086->8086/tcp, :::8086->8086/tcp
grafana                        grafana/grafana                                                  Up 8 days             0.0.0.0:3000->3000/tcp, :::3000->3000/tcp
mosquitto_docker_mosquitto_1   eclipse-mosquitto:latest                                         Up 8 days             0.0.0.0:1883->1883/tcp, :::1883->1883/tcp, 0.0.0.0:9001->9001/tcp, :::9001->9001/tcp
mynodered                      nodered/node-red                                                 Up 8 days (healthy)   0.0.0.0:1880->1880/tcp, :::1880->1880/tcp
```

## app
```
{"ok":true,"version":"394c1d7","source":"influx","influx":{"ok":true},"mqtt":{"connected":true,"lastMessage":"2026-12-26T22:11:12.939Z"}}
```
Live-Snapshot (Auszug):
```
{"ts":"2026-12-26T22:11:13.826Z","power":{"pv":0,"pvRoof":0,"pvCarport":0,"grid":1364,"battery":-21,"house":1343,"heatpump":937,"wallbox":4,"rest":402,"solarThermal":0},"battery":{"soc":5},"heatpump":{"cop":6.4,"heatOutput":6000,"flowTemp":34.6,"dhwTop":42.9,"bufferTop":32.4},"solarThermal":{"collectorTemp":7.8},"outdoorTemp":5.7,"rooms":[{"id":"Wohnzimmer","name":"Wohnzimmer","climate":{"temp":22.4,"hum":52,"co2":1444}},{"id":"Gallerie","name":"Galerie","climate":{"temp":21,"hum":60,"co2":1217}}],"car":{"soc":78,"range":250,"home":true,"plugged":false},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","power":0,"energyWh":1410377.341,"run":null},{"id":"freezer","name":"Gefrier­schrank","power":53,"energyWh":14573.344,"run":null},{"id":"backrohr","name":"Backrohr","power":0,"energyWh":null,"run":null},{"id":"geschirrspueler","name":"Geschirr­spüler","power":0,"energyWh":151842.614,"run":null},{"id":"router","name":"Router","power":49,"energyWh":21482.664,"run":null},{"id":"kuehlschrank","name":"Kühl­schrank","power":0,"energyWh":73306.352,"run":null},{"id":"herd","name":"Herd","power":3,"energyWh":null,"run":null},{"id":"washingmachine","name":"Wasch­maschine","power":0,"energyWh":39130.102,"run":{"source":"miele","running":false,"status":"Off","program":null,"phase":null,"remainingMin":null,"elapsedMin":0,"endsAt":null}}],"stale":[]}
```
Miele / Live-Aktivitäten (ohne Schlüssel):
```
{"configured":true,"linked":true,"connected":true,"lastEvent":"2026-12-25T18:16:53.616Z","lastError":null,"runs":{"washingmachine":{"source":"miele","running":false,"status":"Off","program":null,"phase":null,"remainingMin":null,"elapsedMin":0,"endsAt":null}}}
{"enabled":true,"state":{"geschirrspueler":{"active":false,"endsAt":null,"startedAt":null,"highSince":null,"lastHigh":null},"washingmachine":{"active":false,"endsAt":null,"startedAt":null,"highSince":null,"lastHigh":null}},"log":[{"ts":"2026-12-26T14:42:44.111Z","text":"end geschirrspueler"},{"ts":"2026-12-26T13:45:14.133Z","text":"start geschirrspueler bis 2026-12-26T15:41:43.901Z"},{"ts":"2026-12-25T19:16:43.642Z","text":"end geschirrspueler"},{"ts":"2026-12-25T18:20:43.711Z","text":"start geschirrspueler bis 2026-12-25T20:17:13.568Z"},{"ts":"2026-12-25T18:13:43.654Z","text":"end washingmachine"},{"ts":"2026-12-25T15:33:43.651Z","text":"update washingmachine bis 2026-12-25T18:15:39.728Z"},{"ts":"2026-12-25T15:32:13.708Z","text":"start washingmachine bis 2026-12-25T19:21:06.696Z"},{"ts":"2026-12-25T13:11:43.640Z","text":"end geschirrspueler"},{"ts":"2026-12-25T10:59:13.447Z","text":"start geschirrspueler bis 2026-12-25T12:55:43.310Z"},{"ts":"2026-12-24T09:10:13.063Z","text":"end geschirrspueler"},{"ts":"2026-12-24T08:46:13.021Z","text":"update geschirrspueler bis 2026-12-24T09:01:12.773Z"},{"ts":"2026-12-24T06:50:13.037Z","text":"start geschirrspueler bis 2026-12-24T08:47:12.731Z"},{"ts":"2026-12-23T18:38:42.802Z","text":"end washingmachine"},{"ts":"2026-12-23T15:57:42.677Z","text":"update washingmachine bis 2026-12-23T18:39:30.312Z"},{"ts":"2026-12-23T15:56:12.665Z","text":"start washingmachine bis 2026-12-23T19:45:11.401Z"},{"ts":"2026-12-21T15:35:41.533Z","text":"end gesc
```
Summary heute:
```
{"period":"day","date":"2026-12-26","from":"2026-12-25T23:00:00.000Z","to":"2026-12-26T22:11:13.853Z","end":"2026-12-26T23:00:00.000Z","isCurrent":true,"energy":{"pv":14.727,"pvRoof":8.446,"pvCarport":6.281,"gridImport":13.1,"gridExport":3.73,"batteryCharge":5,"batteryDischarge":4.259,"house":23.355,"heatpump":11.144,"heatpumpHeat":60.284,"wallbox":0.142,"rest":12.069,"solarThermal":2},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","kwh":1.319},{"id":"freezer","name":"Gefrier­schrank","kwh":0.558},{"id":"backrohr","name":"Backrohr","kwh":0.025},{"id":"geschirrspueler","name":"Geschirr­spüler","kwh":0.693},{"id":"router","name":"Router","kwh":0.565},{"id":"kuehlschrank","name":"Kühl­schrank","kwh":0.284},{"id":"herd","name":"Herd","kwh":1.315},{"id":"washingmachine","name":"Wasch­maschine","kwh":0}],"kpi":{"selfSufficiency":0.439,"selfConsumption":0.747,"cop":5.41},"missing":[]}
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
/var/lib/docker/volumes/61250a636f08f3fff1656b1abfadc442b11a08347b45f24cb549934ab1f180dc/_data -> /etc/influxdb2
/home/pi/influxdb-config/influxdb.yml -> /etc/influxdb2/config.yml
/media/pi/PortableSSD/influxdb-data -> /var/lib/influxdb2

/media/pi/PortableSSD/influxdb-data: /dev/sdb1 ext4   rw,relatime,stripe=256 | 371G/916G (43%)
/var/lib/docker/volumes/61250a636f08f3fff1656b1abfadc442b11a08347b45f24cb549934ab1f180dc/_data:  | 
/home/pi/influxdb-config/influxdb.yml: /dev/sda2 ext4   rw,noatime,stripe=8191 | 396G/916G (46%)
NAME          SIZE TYPE MOUNTPOINT            MODEL
sda         931,5G disk                       WDC WDS100T2B0B
├─sda1        512M part /boot/firmware        
└─sda2        931G part /                     
sdb         931,5G disk                       Portable SSD
└─sdb1      931,5G part /media/pi/PortableSSD 
mmcblk0      58,2G disk                       
├─mmcblk0p1   512M part /media/pi/bootfs      
└─mmcblk0p2  57,7G part /media/pi/rootfs      
Kernel (USB/Platte, letzte 24 h):
```

## Zugriff von außen
- caddy: active
- sites: paulrigger.synology.me, paulrigger.ddnsfree.com;energie.paulrigger.ddnsfree.com;avoir.paulrigger.ddnsfree.com;anlagen.paulrigger.ddnsfree.com;kultur.paulrigger.ddnsfree.com;coach.paulrigger.ddnsfree.com;e-ink.paulrigger.ddnsfree.com
- app-host: https://energie.paulrigger.ddnsfree.com
- DNS zeigt auf aktuelle öffentliche IP: ja
- zertifikat gültig bis: Mar 21 10:10:54 2027 GMT
- https /api/live ohne Login (erwartet 401): 401
- app-login von außen: {"required":true,"ok":false}
- tailscale: online
