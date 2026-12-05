# Pi Status
- time: 2026-12-05T19:18:43+01:00
- host: systapi2  (10.0.1.1)
- commit: 6e68307
- uptime: up 4 days, 1 hour, 6 minutes
- load: 0.23 0.17 0.14
- mem: 
- disk /: 375G/916G (44%)
- temp: temp=47.7'C

## docker ps
```
NAMES                          IMAGE                                                            STATUS                  PORTS
smarthome-app                  smarthome-app:local                                              Up 28 hours (healthy)   0.0.0.0:8090->8090/tcp, :::8090->8090/tcp
immich_server                  ghcr.io/immich-app/immich-server:v3                              Up 4 days (healthy)     0.0.0.0:2283->2283/tcp, :::2283->2283/tcp
immich_machine_learning        ghcr.io/immich-app/immich-machine-learning:v3                    Up 4 days (healthy)     
immich_postgres                ghcr.io/immich-app/postgres:14-vectorchord0.4.3-pgvectors0.2.0   Up 4 days (healthy)     5432/tcp
immich_redis                   valkey/valkey:9                                                  Up 4 days (healthy)     6379/tcp
garmin_mcp_garmin-mcp_1        garmin_mcp_garmin-mcp                                            Up 4 days               127.0.0.1:8000->8000/tcp
influxdb                       influxdb:2.7                                                     Up 4 days               0.0.0.0:8086->8086/tcp, :::8086->8086/tcp
grafana                        grafana/grafana                                                  Up 4 days               0.0.0.0:3000->3000/tcp, :::3000->3000/tcp
mosquitto_docker_mosquitto_1   eclipse-mosquitto:latest                                         Up 4 days               0.0.0.0:1883->1883/tcp, :::1883->1883/tcp, 0.0.0.0:9001->9001/tcp, :::9001->9001/tcp
mynodered                      nodered/node-red                                                 Up 4 days (healthy)     0.0.0.0:1880->1880/tcp, :::1880->1880/tcp
```

## app
```
{"ok":true,"version":"6e68307","source":"influx","influx":{"ok":true},"mqtt":{"connected":true,"lastMessage":"2026-12-05T18:18:41.219Z"}}
```
Live-Snapshot (Auszug):
```
{"ts":"2026-12-05T18:18:43.671Z","power":{"pv":0,"pvRoof":0,"pvCarport":0,"grid":1791,"battery":-21,"house":1770,"heatpump":1428,"wallbox":5,"rest":337,"solarThermal":0},"battery":{"soc":7},"heatpump":{"cop":4.43,"heatOutput":6300,"flowTemp":41.3,"dhwTop":51.6,"bufferTop":40.2},"solarThermal":{"collectorTemp":9.5},"outdoorTemp":0.2,"rooms":[{"id":"Wohnzimmer","name":"Wohnzimmer","climate":{"temp":20.2,"hum":43,"co2":357}},{"id":"Gallerie","name":"Galerie","climate":{"temp":19,"hum":53,"co2":393}}],"car":{"soc":66,"range":192,"home":false,"plugged":false},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","power":3,"energyWh":1379020.856,"run":null},{"id":"freezer","name":"Gefrier­schrank","power":55,"energyWh":3467.985,"run":null},{"id":"backrohr","name":"Backrohr","power":0,"energyWh":null,"run":null},{"id":"geschirrspueler","name":"Geschirr­spüler","power":1,"energyWh":132756.387,"run":null},{"id":"router","name":"Router","power":16,"energyWh":2874.758,"run":null},{"id":"kuehlschrank","name":"Kühl­schrank","power":0,"energyWh":67189.825,"run":null},{"id":"herd","name":"Herd","power":0,"energyWh":null,"run":null},{"id":"washingmachine","name":"Wasch­maschine","power":0,"energyWh":33238.777,"run":{"source":"miele","running":false,"status":"Off","program":null,"phase":null,"remainingMin":null,"elapsedMin":0,"endsAt":null}}],"stale":[]}
```
Miele / Live-Aktivitäten (ohne Schlüssel):
```
{"configured":true,"linked":true,"connected":true,"lastEvent":"2026-12-04T14:18:32.277Z","lastError":null,"runs":{"washingmachine":{"source":"miele","running":false,"status":"Off","program":null,"phase":null,"remainingMin":null,"elapsedMin":0,"endsAt":null}}}
{"enabled":true,"state":{"geschirrspueler":{"active":false,"endsAt":null,"startedAt":null,"highSince":null,"lastHigh":null},"washingmachine":{"active":false,"endsAt":null,"startedAt":null,"highSince":null,"lastHigh":null}},"log":[{"ts":"2026-12-04T15:38:32.144Z","text":"end geschirrspueler"},{"ts":"2026-12-04T15:13:32.064Z","text":"update geschirrspueler bis 2026-12-04T15:28:31.815Z"},{"ts":"2026-12-04T14:59:02.028Z","text":"update geschirrspueler bis 2026-12-04T15:14:01.794Z"},{"ts":"2026-12-04T14:45:01.899Z","text":"update geschirrspueler bis 2026-12-04T15:00:01.737Z"},{"ts":"2026-12-04T14:31:02.143Z","text":"update geschirrspueler bis 2026-12-04T14:46:01.735Z"}]}
```
Summary heute:
```
{"period":"day","date":"2026-12-05","from":"2026-12-04T23:00:00.000Z","to":"2026-12-05T18:18:43.705Z","end":"2026-12-05T23:00:00.000Z","isCurrent":true,"energy":{"pv":4.259,"pvRoof":1.409,"pvCarport":2.85,"gridImport":28.32,"gridExport":0,"batteryCharge":0.3,"batteryDischarge":0,"house":32.28,"heatpump":24.62,"heatpumpHeat":99.079,"wallbox":0.117,"rest":7.542,"solarThermal":0},"appliances":[{"id":"coffeemachine","name":"Kaffee­maschine","kwh":0.031},{"id":"freezer","name":"Gefrier­schrank","kwh":0.371},{"id":"backrohr","name":"Backrohr","kwh":0.02},{"id":"geschirrspueler","name":"Geschirr­spüler","kwh":0.02},{"id":"router","name":"Router","kwh":0.324},{"id":"kuehlschrank","name":"Kühl­schrank","kwh":0.171},{"id":"herd","name":"Herd","kwh":0.019},{"id":"washingmachine","name":"Wasch­maschine","kwh":0}],"kpi":{"selfSufficiency":0.123,"selfConsumption":1,"cop":4.02},"missing":[]}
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
/home/pi/influxdb-config/influxdb.yml: /dev/sda2 ext4   rw,noatime,stripe=8191 | 375G/916G (44%)
/media/pi/PortableSSD/influxdb-data: /dev/sdb1 ext4   rw,relatime,stripe=256 | 208G/916G (24%)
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
