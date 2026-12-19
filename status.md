# Pi Status
- time: 2026-12-19T21:15:38+01:00
- host: systapi2  (10.0.1.1)
- commit: 394c1d7
- uptime: up 1 day, 9 hours, 36 minutes
- load: 0.79 0.38 0.26
- mem: 
- disk /: 390G/916G (45%)
- temp: temp=49.9'C

## docker ps
```
NAMES                          IMAGE                                                            STATUS                  PORTS
coach                          deploy-coach                                                     Up 31 minutes           127.0.0.1:8094->8094/tcp
smarthome-app                  smarthome-app:local                                              Up 34 hours (healthy)   0.0.0.0:8090->8090/tcp, :::8090->8090/tcp
immich_server                  ghcr.io/immich-app/immich-server:v3                              Up 34 hours (healthy)   0.0.0.0:2283->2283/tcp, :::2283->2283/tcp
immich_machine_learning        ghcr.io/immich-app/immich-machine-learning:v3                    Up 34 hours (healthy)   
immich_postgres                ghcr.io/immich-app/postgres:14-vectorchord0.4.3-pgvectors0.2.0   Up 34 hours (healthy)   5432/tcp
immich_redis                   valkey/valkey:9                                                  Up 34 hours (healthy)   6379/tcp
garmin_mcp_garmin-mcp_1        garmin_mcp_garmin-mcp                                            Up 34 hours             127.0.0.1:8000->8000/tcp
influxdb                       influxdb:2.7                                                     Up 34 hours             0.0.0.0:8086->8086/tcp, :::8086->8086/tcp
grafana                        grafana/grafana                                                  Up 34 hours             0.0.0.0:3000->3000/tcp, :::3000->3000/tcp
mosquitto_docker_mosquitto_1   eclipse-mosquitto:latest                                         Up 34 hours             0.0.0.0:1883->1883/tcp, :::1883->1883/tcp, 0.0.0.0:9001->9001/tcp, :::9001->9001/tcp
mynodered                      nodered/node-red                                                 Up 34 hours (healthy)   0.0.0.0:1880->1880/tcp, :::1880->1880/tcp
```

## app
```
{"ok":true,"version":"394c1d7","source":"influx","influx":{"ok":true},"mqtt":{"connected":true,"lastMessage":"2026-12-19T20:15:37.416Z"}}
```
Live-Snapshot (Auszug):
```
{"ts":"2026-12-19T20:15:38.658Z","power":{"pv":0,"pvRoof":0,"pvCarport":0,"grid":329,"battery":-21,"house":308,"heatpump":0,"wallbox":6,"rest":302,"solarThermal":0},"battery":{"soc":5},"heatpump":{"cop":0,"heatOutput":0,"flowTemp":30.1,"dhwTop":46.5,"bufferTop":33.8},"solarThermal":{"collectorTemp":10.7},"outdoorTemp":3.4,"rooms":[{"id":"Wohnzimmer","name":"Wohnzimmer","climate":{"temp":22.6,"hum":50,"co2":1418}},{"id":"Gallerie","name":"Galerie","climate":{"temp":19.5,"hum":57,"co2":1138}}],"car":{"soc":80,"range":267,"home":true,"plugged":true},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","power":0,"energyWh":1398280.671,"run":null},{"id":"freezer","name":"Gefrier­schrank","power":55,"energyWh":10676.417,"run":null},{"id":"backrohr","name":"Backrohr","power":0,"energyWh":null,"run":null},{"id":"geschirrspueler","name":"Geschirr­spüler","power":0,"energyWh":146444.287,"run":null},{"id":"router","name":"Router","power":50,"energyWh":15528.728,"run":null},{"id":"kuehlschrank","name":"Kühl­schrank","power":0,"energyWh":71392.427,"run":null},{"id":"herd","name":"Herd","power":0,"energyWh":null,"run":null},{"id":"washingmachine","name":"Wasch­maschine","power":1,"energyWh":36396.664,"run":{"source":"miele","running":false,"status":"Off","program":null,"phase":null,"remainingMin":null,"elapsedMin":0,"endsAt":null}}],"stale":[]}
```
Miele / Live-Aktivitäten (ohne Schlüssel):
```
{"configured":true,"linked":true,"connected":false,"lastEvent":"2026-12-19T12:43:55.122Z","lastError":"terminated","runs":{"washingmachine":{"source":"miele","running":false,"status":"Off","program":null,"phase":null,"remainingMin":null,"elapsedMin":0,"endsAt":null}}}
{"enabled":true,"state":{"geschirrspueler":{"active":false,"endsAt":null,"startedAt":null,"highSince":null,"lastHigh":null},"washingmachine":{"active":false,"endsAt":null,"startedAt":null,"highSince":null,"lastHigh":null}},"log":[{"ts":"2026-12-19T15:05:40.249Z","text":"end geschirrspueler"},{"ts":"2026-12-19T14:42:40.332Z","text":"update geschirrspueler bis 2026-12-19T14:57:39.975Z"},{"ts":"2026-12-19T12:46:40.196Z","text":"start geschirrspueler bis 2026-12-19T14:43:39.924Z"},{"ts":"2026-12-18T16:29:09.505Z","text":"end washingmachine"},{"ts":"2026-12-18T15:41:09.354Z","text":"end geschirrspueler"},{"ts":"2026-12-18T15:16:39.373Z","text":"update geschirrspueler bis 2026-12-18T15:31:39.179Z"},{"ts":"2026-12-18T13:52:09.473Z","text":"update washingmachine bis 2026-12-18T16:30:04.121Z"},{"ts":"2026-12-18T13:51:09.548Z","text":"start washingmachine bis 2026-12-18T16:35:08.508Z"},{"ts":"2026-12-18T13:20:09.412Z","text":"start geschirrspueler bis 2026-12-18T15:17:09.178Z"},{"ts":"2026-12-18T10:56:09.428Z","text":"end geschirrspueler"}]}
```
Summary heute:
```
{"period":"day","date":"2026-12-19","from":"2026-12-18T23:00:00.000Z","to":"2026-12-19T20:15:38.686Z","end":"2026-12-19T23:00:00.000Z","isCurrent":true,"energy":{"pv":7.223,"pvRoof":2.778,"pvCarport":4.445,"gridImport":44.031,"gridExport":0.764,"batteryCharge":1.26,"batteryDischarge":1.065,"house":50.296,"heatpump":17.115,"heatpumpHeat":80.269,"wallbox":17.208,"rest":15.973,"solarThermal":0},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","kwh":2.281},{"id":"freezer","name":"Gefrier­schrank","kwh":0.5},{"id":"backrohr","name":"Backrohr","kwh":0.021},{"id":"geschirrspueler","name":"Geschirr­spüler","kwh":1.346},{"id":"router","name":"Router","kwh":0.397},{"id":"kuehlschrank","name":"Kühl­schrank","kwh":0.285},{"id":"herd","name":"Herd","kwh":1.368},{"id":"washingmachine","name":"Wasch­maschine","kwh":0}],"kpi":{"selfSufficiency":0.125,"selfConsumption":0.894,"cop":4.69},"missing":[]}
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

/var/lib/docker/volumes/61250a636f08f3fff1656b1abfadc442b11a08347b45f24cb549934ab1f180dc/_data:  | 
/home/pi/influxdb-config/influxdb.yml: /dev/sda2 ext4   rw,noatime,stripe=8191 | 390G/916G (45%)
/media/pi/PortableSSD/influxdb-data: /dev/sdb1 ext4   rw,relatime,stripe=256 | 369G/916G (43%)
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
- sites: paulrigger.synology.me, paulrigger.ddnsfree.com;energie.paulrigger.ddnsfree.com;avoir.paulrigger.ddnsfree.com;anlagen.paulrigger.ddnsfree.com;kultur.paulrigger.ddnsfree.com;coach.paulrigger.ddnsfree.com
- app-host: https://energie.paulrigger.ddnsfree.com
- DNS zeigt auf aktuelle öffentliche IP: ja
- zertifikat gültig bis: Jan 20 18:21:48 2027 GMT
- https /api/live ohne Login (erwartet 401): 401
- app-login von außen: {"required":true,"ok":false}
- tailscale: online
