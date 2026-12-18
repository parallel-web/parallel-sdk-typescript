# Parallel

Types:

- <code><a href="./src/resources/top-level.ts">AdvancedExtractSettings</a></code>
- <code><a href="./src/resources/top-level.ts">AdvancedSearchSettings</a></code>
- <code><a href="./src/resources/top-level.ts">ExcerptSettings</a></code>
- <code><a href="./src/resources/top-level.ts">ExtractError</a></code>
- <code><a href="./src/resources/top-level.ts">ExtractResponse</a></code>
- <code><a href="./src/resources/top-level.ts">ExtractResult</a></code>
- <code><a href="./src/resources/top-level.ts">FetchPolicy</a></code>
- <code><a href="./src/resources/top-level.ts">FullContentSettings</a></code>
- <code><a href="./src/resources/top-level.ts">SearchResult</a></code>
- <code><a href="./src/resources/top-level.ts">UsageItem</a></code>
- <code><a href="./src/resources/top-level.ts">WebSearchResult</a></code>

Methods:

- <code title="post /v1/extract">client.<a href="./src/index.ts">extract</a>({ ...params }) -> ExtractResponse</code>
- <code title="post /v1/search">client.<a href="./src/index.ts">search</a>({ ...params }) -> SearchResult</code>

# Shared

Types:

- <code><a href="./src/resources/shared.ts">AdvancedVerticalSearchSettings</a></code>
- <code><a href="./src/resources/shared.ts">CoordinatesLocation</a></code>
- <code><a href="./src/resources/shared.ts">ErrorObject</a></code>
- <code><a href="./src/resources/shared.ts">ErrorResponse</a></code>
- <code><a href="./src/resources/shared.ts">NamedPlaceLocation</a></code>
- <code><a href="./src/resources/shared.ts">SourcePolicy</a></code>
- <code><a href="./src/resources/shared.ts">Warning</a></code>

# [Responses](src/resources/responses/api.md)

# Decisions

Types:

- <code><a href="./src/resources/decisions.ts">AdvancedDecisionSettings</a></code>
- <code><a href="./src/resources/decisions.ts">DecisionRequest</a></code>
- <code><a href="./src/resources/decisions.ts">DecisionResponse</a></code>
- <code><a href="./src/resources/decisions.ts">DecisionState</a></code>

Methods:

- <code title="post /v1/decisions">client.decisions.<a href="./src/resources/decisions.ts">create</a>({ ...params }) -> DecisionResponse</code>

# Flights

Types:

- <code><a href="./src/resources/flights.ts">AdvancedFlightSearchSettings</a></code>
- <code><a href="./src/resources/flights.ts">FlightCodeshare</a></code>
- <code><a href="./src/resources/flights.ts">FlightCodeshareFare</a></code>
- <code><a href="./src/resources/flights.ts">FlightLayoverResult</a></code>
- <code><a href="./src/resources/flights.ts">FlightLegResult</a></code>
- <code><a href="./src/resources/flights.ts">FlightSearchRequest</a></code>
- <code><a href="./src/resources/flights.ts">FlightSearchResponse</a></code>
- <code><a href="./src/resources/flights.ts">FlightSearchResult</a></code>
- <code><a href="./src/resources/flights.ts">FlightSegmentResult</a></code>
- <code><a href="./src/resources/flights.ts">HourWindow</a></code>

Methods:

- <code title="post /v1/flights/search">client.flights.<a href="./src/resources/flights.ts">search</a>({ ...params }) -> FlightSearchResponse</code>

# Hotels

Types:

- <code><a href="./src/resources/hotels.ts">HotelOffer</a></code>
- <code><a href="./src/resources/hotels.ts">HotelSearchRequest</a></code>
- <code><a href="./src/resources/hotels.ts">HotelSearchResponse</a></code>
- <code><a href="./src/resources/hotels.ts">HotelSearchResult</a></code>

Methods:

- <code title="post /v1/hotels/search">client.hotels.<a href="./src/resources/hotels.ts">search</a>({ ...params }) -> HotelSearchResponse</code>

# Images

Types:

- <code><a href="./src/resources/images.ts">AdvancedImageSearchSettings</a></code>
- <code><a href="./src/resources/images.ts">ImageSearchRequest</a></code>
- <code><a href="./src/resources/images.ts">ImageSearchResponse</a></code>
- <code><a href="./src/resources/images.ts">ImageSearchResult</a></code>
- <code><a href="./src/resources/images.ts">ImageSourcePolicy</a></code>

Methods:

- <code title="post /v1/images/search">client.images.<a href="./src/resources/images.ts">search</a>({ ...params }) -> ImageSearchResponse</code>

# Places

Types:

- <code><a href="./src/resources/places.ts">HourInterval</a></code>
- <code><a href="./src/resources/places.ts">PlaceSearchRequest</a></code>
- <code><a href="./src/resources/places.ts">PlaceSearchResponse</a></code>
- <code><a href="./src/resources/places.ts">PlaceSearchResult</a></code>
- <code><a href="./src/resources/places.ts">WeeklyHours</a></code>

Methods:

- <code title="post /v1/places/search">client.places.<a href="./src/resources/places.ts">search</a>({ ...params }) -> PlaceSearchResponse</code>

# Shopping

Types:

- <code><a href="./src/resources/shopping.ts">AdvancedProductSearchSettings</a></code>
- <code><a href="./src/resources/shopping.ts">ProductOffer</a></code>
- <code><a href="./src/resources/shopping.ts">ProductSearchRequest</a></code>
- <code><a href="./src/resources/shopping.ts">ProductSearchResponse</a></code>
- <code><a href="./src/resources/shopping.ts">ProductSearchResult</a></code>

Methods:

- <code title="post /v1/shopping/search">client.shopping.<a href="./src/resources/shopping.ts">search</a>({ ...params }) -> ProductSearchResponse</code>

# TaskRun

Types:

- <code><a href="./src/resources/task-run.ts">AutoSchema</a></code>
- <code><a href="./src/resources/task-run.ts">Citation</a></code>
- <code><a href="./src/resources/task-run.ts">ErrorEvent</a></code>
- <code><a href="./src/resources/task-run.ts">FieldBasis</a></code>
- <code><a href="./src/resources/task-run.ts">JsonSchema</a></code>
- <code><a href="./src/resources/task-run.ts">McpServer</a></code>
- <code><a href="./src/resources/task-run.ts">McpToolCall</a></code>
- <code><a href="./src/resources/task-run.ts">RunInput</a></code>
- <code><a href="./src/resources/task-run.ts">TaskAdvancedSettings</a></code>
- <code><a href="./src/resources/task-run.ts">TaskRun</a></code>
- <code><a href="./src/resources/task-run.ts">TaskRunEvent</a></code>
- <code><a href="./src/resources/task-run.ts">TaskRunJsonOutput</a></code>
- <code><a href="./src/resources/task-run.ts">TaskRunProgressMessageEvent</a></code>
- <code><a href="./src/resources/task-run.ts">TaskRunProgressStatsEvent</a></code>
- <code><a href="./src/resources/task-run.ts">TaskRunResult</a></code>
- <code><a href="./src/resources/task-run.ts">TaskRunSourceStats</a></code>
- <code><a href="./src/resources/task-run.ts">TaskRunTextOutput</a></code>
- <code><a href="./src/resources/task-run.ts">TaskSpec</a></code>
- <code><a href="./src/resources/task-run.ts">TextSchema</a></code>
- <code><a href="./src/resources/task-run.ts">Webhook</a></code>
- <code><a href="./src/resources/task-run.ts">TaskRunEventsResponse</a></code>

Methods:

- <code title="post /v1/tasks/runs">client.taskRun.<a href="./src/resources/task-run.ts">create</a>({ ...params }) -> TaskRun</code>
- <code title="get /v1/tasks/runs/{run_id}">client.taskRun.<a href="./src/resources/task-run.ts">retrieve</a>(runID) -> TaskRun</code>
- <code title="get /v1/tasks/runs/{run_id}/events">client.taskRun.<a href="./src/resources/task-run.ts">events</a>(runID) -> TaskRunEventsResponse</code>
- <code title="get /v1/tasks/runs/{run_id}/result">client.taskRun.<a href="./src/resources/task-run.ts">result</a>(runID, { ...params }) -> TaskRunResult</code>
- <code title="get /v1/tasks/runs/{run_id}/input">client.taskRun.<a href="./src/resources/task-run.ts">retrieveInput</a>(runID) -> RunInput</code>

# TaskGroup

Types:

- <code><a href="./src/resources/task-group.ts">TaskGroup</a></code>
- <code><a href="./src/resources/task-group.ts">TaskGroupRunResponse</a></code>
- <code><a href="./src/resources/task-group.ts">TaskGroupStatus</a></code>
- <code><a href="./src/resources/task-group.ts">TaskGroupStatusEvent</a></code>
- <code><a href="./src/resources/task-group.ts">TaskGroupEventsResponse</a></code>
- <code><a href="./src/resources/task-group.ts">TaskGroupGetRunsResponse</a></code>

Methods:

- <code title="post /v1/tasks/groups">client.taskGroup.<a href="./src/resources/task-group.ts">create</a>({ ...params }) -> TaskGroup</code>
- <code title="get /v1/tasks/groups/{taskgroup_id}">client.taskGroup.<a href="./src/resources/task-group.ts">retrieve</a>(taskGroupID) -> TaskGroup</code>
- <code title="post /v1/tasks/groups/{taskgroup_id}/runs">client.taskGroup.<a href="./src/resources/task-group.ts">addRuns</a>(taskGroupID, { ...params }) -> TaskGroupRunResponse</code>
- <code title="get /v1/tasks/groups/{taskgroup_id}/events">client.taskGroup.<a href="./src/resources/task-group.ts">events</a>(taskGroupID, { ...params }) -> TaskGroupEventsResponse</code>
- <code title="get /v1/tasks/groups/{taskgroup_id}/runs">client.taskGroup.<a href="./src/resources/task-group.ts">getRuns</a>(taskGroupID, { ...params }) -> TaskGroupGetRunsResponse</code>
- <code title="get /v1/tasks/groups/{taskgroup_id}/runs/{run_id}">client.taskGroup.<a href="./src/resources/task-group.ts">retrieveRun</a>(runID, { ...params }) -> TaskRun</code>

# Monitor

Types:

- <code><a href="./src/resources/monitor.ts">AdvancedMonitorSettings</a></code>
- <code><a href="./src/resources/monitor.ts">CreateMonitorRequest</a></code>
- <code><a href="./src/resources/monitor.ts">Monitor</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorCompletionEvent</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorErrorEvent</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorEventStreamEvent</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorEventStreamResponseSettings</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorEventStreamSettings</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorSnapshotEvent</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorSnapshotOutput</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorSnapshotResponseSettings</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorSnapshotSettings</a></code>
- <code><a href="./src/resources/monitor.ts">MonitorWebhook</a></code>
- <code><a href="./src/resources/monitor.ts">PaginatedMonitorEvents</a></code>
- <code><a href="./src/resources/monitor.ts">PaginatedMonitorResponse</a></code>
- <code><a href="./src/resources/monitor.ts">UpdateMonitorEventStreamSettings</a></code>
- <code><a href="./src/resources/monitor.ts">UpdateMonitorRequest</a></code>

Methods:

- <code title="post /v1/monitors">client.monitor.<a href="./src/resources/monitor.ts">create</a>({ ...params }) -> Monitor</code>
- <code title="get /v1/monitors/{monitor_id}">client.monitor.<a href="./src/resources/monitor.ts">retrieve</a>(monitorID) -> Monitor</code>
- <code title="post /v1/monitors/{monitor_id}/update">client.monitor.<a href="./src/resources/monitor.ts">update</a>(monitorID, { ...params }) -> Monitor</code>
- <code title="get /v1/monitors">client.monitor.<a href="./src/resources/monitor.ts">list</a>({ ...params }) -> PaginatedMonitorResponse</code>
- <code title="post /v1/monitors/{monitor_id}/cancel">client.monitor.<a href="./src/resources/monitor.ts">cancel</a>(monitorID) -> Monitor</code>
- <code title="get /v1/monitors/{monitor_id}/events">client.monitor.<a href="./src/resources/monitor.ts">events</a>(monitorID, { ...params }) -> PaginatedMonitorEvents</code>
- <code title="post /v1/monitors/{monitor_id}/trigger">client.monitor.<a href="./src/resources/monitor.ts">trigger</a>(monitorID) -> void</code>

# [Beta](src/resources/beta/api.md)
