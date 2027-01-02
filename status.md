# Pi Status
- time: 2027-01-02T17:09:37+01:00
- host: systapi2  (10.0.1.1)
- commit: 394c1d7
- uptime: up 2 weeks, 1 day, 5 hours, 30 minutes
- load: 0.14 0.17 0.18
- mem: 
- disk /: 416G/916G (48%)
- temp: temp=48.8'C

## docker ps
```
NAMES                          IMAGE                                                            STATUS                 PORTS
e-ink                          e-ink-eink                                                       Up 47 hours            127.0.0.1:8095->8095/tcp
kochen                         kochen-kochen                                                    Up 2 days (healthy)    127.0.0.1:8096->8096/tcp
coach                          coach-coach                                                      Up 2 days              127.0.0.1:8094->8094/tcp
smarthome-app                  smarthome-app:local                                              Up 2 weeks (healthy)   0.0.0.0:8090->8090/tcp, :::8090->8090/tcp
immich_server                  ghcr.io/immich-app/immich-server:v3                              Up 2 weeks (healthy)   0.0.0.0:2283->2283/tcp, :::2283->2283/tcp
immich_machine_learning        ghcr.io/immich-app/immich-machine-learning:v3                    Up 2 weeks (healthy)   
immich_postgres                ghcr.io/immich-app/postgres:14-vectorchord0.4.3-pgvectors0.2.0   Up 2 weeks (healthy)   5432/tcp
immich_redis                   valkey/valkey:9                                                  Up 2 weeks (healthy)   6379/tcp
garmin_mcp_garmin-mcp_1        garmin_mcp_garmin-mcp                                            Up 2 weeks             127.0.0.1:8000->8000/tcp
influxdb                       influxdb:2.7                                                     Up 2 weeks             0.0.0.0:8086->8086/tcp, :::8086->8086/tcp
grafana                        grafana/grafana                                                  Up 2 weeks             0.0.0.0:3000->3000/tcp, :::3000->3000/tcp
mosquitto_docker_mosquitto_1   eclipse-mosquitto:latest                                         Up 2 weeks             0.0.0.0:1883->1883/tcp, :::1883->1883/tcp, 0.0.0.0:9001->9001/tcp, :::9001->9001/tcp
mynodered                      nodered/node-red                                                 Up 2 weeks (healthy)   0.0.0.0:1880->1880/tcp, :::1880->1880/tcp
```

## app
```
{"ok":true,"version":"394c1d7","source":"influx","influx":{"ok":true},"mqtt":{"connected":true,"lastMessage":"2027-01-02T16:09:34.646Z"}}
```
Live-Snapshot (Auszug):
```
{"ts":"2027-01-02T16:09:37.512Z","power":{"pv":0,"pvRoof":0,"pvCarport":0,"grid":304,"battery":-21,"house":283,"heatpump":0,"wallbox":4,"rest":279,"solarThermal":0},"battery":{"soc":5},"heatpump":{"cop":0,"heatOutput":0,"flowTemp":37.4,"dhwTop":47.2,"bufferTop":39.3},"solarThermal":{"collectorTemp":27.3},"outdoorTemp":3.5,"rooms":[{"id":"Wohnzimmer","name":"Wohnzimmer","climate":{"temp":21.1,"hum":47,"co2":571}},{"id":"Gallerie","name":"Galerie","climate":{"temp":19.4,"hum":58,"co2":636}}],"car":{"soc":49,"range":150,"home":false,"plugged":false},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","power":0,"energyWh":1418704.968,"run":null},{"id":"freezer","name":"Gefrier­schrank","power":51,"energyWh":18404.117,"run":null},{"id":"backrohr","name":"Backrohr","power":0,"energyWh":null,"run":null},{"id":"geschirrspueler","name":"Geschirr­spüler","power":0,"energyWh":156769.995,"run":null},{"id":"router","name":"Router","power":49,"energyWh":27671.789,"run":null},{"id":"kuehlschrank","name":"Kühl­schrank","power":0,"energyWh":75056.584,"run":null},{"id":"herd","name":"Herd","power":0,"energyWh":null,"run":null},{"id":"washingmachine","name":"Wasch­maschine","power":0,"energyWh":41405.055,"run":{"source":"miele","running":false,"status":"Off","program":null,"phase":null,"remainingMin":null,"elapsedMin":0,"endsAt":null}}],"stale":[]}
```
Miele / Live-Aktivitäten (ohne Schlüssel):
```
{"configured":true,"linked":true,"connected":true,"lastEvent":"2027-01-02T13:37:01.326Z","lastError":null,"runs":{"washingmachine":{"source":"miele","running":false,"status":"Off","program":null,"phase":null,"remainingMin":null,"elapsedMin":0,"endsAt":null}}}
{"enabled":true,"state":{"geschirrspueler":{"active":false,"endsAt":null,"startedAt":null,"highSince":null,"lastHigh":null},"washingmachine":{"active":false,"endsAt":null,"startedAt":null,"highSince":null,"lastHigh":null}},"log":[{"ts":"2027-01-02T12:52:48.280Z","text":"end washingmachine"},{"ts":"2027-01-02T10:32:18.129Z","text":"update washingmachine bis 2027-01-02T12:56:07.699Z"},{"ts":"2027-01-02T10:30:48.197Z","text":"start washingmachine bis 2027-01-02T14:19:33.053Z"},{"ts":"2027-01-01T16:32:47.797Z","text":"end geschirrspueler"},{"ts":"2027-01-01T16:07:47.707Z","text":"update geschirrspueler bis 2027-01-01T16:22:47.532Z"},{"ts":"2027-01-01T14:11:17.765Z","text":"start geschirrspueler bis 2027-01-01T16:08:17.521Z"},{"ts":"2026-12-31T13:35:16.900Z","text":"end washingmachine"},{"ts":"2026-12-31T13:10:16.921Z","text":"update washingmachine bis 2026-12-31T13:35:12.258Z"},{"ts":"2026-12-31T11:14:46.824Z","text":"end geschirrspueler"},{"ts":"2026-12-31T10:52:16.852Z","text":"update washingmachine bis 2026-12-31T13:28:08.848Z"},{"ts":"2026-12-31T10:48:46.935Z","text":"update geschirrspueler bis 2026-12-31T11:03:46.619Z"},{"ts":"2026-12-31T10:43:16.840Z","text":"start washingmachine bis 2026-12-31T13:42:14.117Z"},{"ts":"2026-12-31T08:52:46.792Z","text":"start geschirrspueler bis 2026-12-31T10:49:46.568Z"},{"ts":"2026-12-29T20:50:45.811Z","text":"end washingmachine"},{"ts":"2026-12-29T19:53:45.804Z","text":"update washingmachine bis 2026-12-29T20:52:31.854Z"},{"ts":"2026-12-29T
```
Summary heute:
```
{"period":"day","date":"2027-01-02","from":"2027-01-01T23:00:00.000Z","to":"2027-01-02T16:09:37.538Z","end":"2027-01-02T23:00:00.000Z","isCurrent":true,"energy":{"pv":6.318,"pvRoof":2.341,"pvCarport":3.978,"gridImport":14.965,"gridExport":0.328,"batteryCharge":1.09,"batteryDischarge":0.862,"house":20.727,"heatpump":13.175,"heatpumpHeat":65.583,"wallbox":0.107,"rest":7.445,"solarThermal":0},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","kwh":0.834},{"id":"freezer","name":"Gefrier­schrank","kwh":0.426},{"id":"backrohr","name":"Backrohr","kwh":0.017},{"id":"geschirrspueler","name":"Geschirr­spüler","kwh":0},{"id":"router","name":"Router","kwh":0.841},{"id":"kuehlschrank","name":"Kühl­schrank","kwh":0.171},{"id":"herd","name":"Herd","kwh":0.284},{"id":"washingmachine","name":"Wasch­maschine","kwh":0.122}],"kpi":{"selfSufficiency":0.278,"selfConsumption":0.948,"cop":4.98},"missing":[]}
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
/home/pi/influxdb-config/influxdb.yml: /dev/sda2 ext4   rw,noatime,stripe=8191 | 416G/916G (48%)
/media/pi/PortableSSD/influxdb-data: /dev/sdb1 ext4   rw,relatime,stripe=256 | 374G/916G (43%)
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
- sites: paulrigger.synology.me, paulrigger.ddnsfree.com;energie.paulrigger.ddnsfree.com;avoir.paulrigger.ddnsfree.com;anlagen.paulrigger.ddnsfree.com;kultur.paulrigger.ddnsfree.com;coach.paulrigger.ddnsfree.com;e-ink.paulrigger.ddnsfree.com;kochen.paulrigger.ddnsfree.com
- app-host: https://energie.paulrigger.ddnsfree.com
- DNS zeigt auf aktuelle öffentliche IP: ja
- zertifikat gültig bis: Mar 21 10:10:54 2027 GMT
- https /api/live ohne Login (erwartet 401): 401
- app-login von außen: {"required":true,"ok":false}
- tailscale: online
