# ScheduledAttributes

# ScheduledAttributes

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | The ID of the scheduled trigger. It is always `idn:cron-schedule` in responses. | [optional] 
**IntegrationId** | **String** | Vendor integration ID of the OAuth client of an external trigger. It is null for other triggers and for external triggers that use a personal client. Always returned in responses. | [optional] 
**Frequency** |  **Enum** [  "daily",    "weekly",    "monthly",    "yearly",    "cronSchedule" ] | Frequency of execution. It is required when you create or update a workflow with a scheduled trigger. For `cronSchedule`, set `cronString`; for the other values, set the matching `dailyTimes`, `weekly*`, `monthly*` or `yearly*` fields, and the API builds the cron expression. | [required]
**TimeZone** | **String** | Time zone identifier | [optional] 
**CronString** | **String** | A valid CRON expression | [optional] 
**DailyTimes** | **[]String** | Scheduled execution times of a daily schedule. | [optional] 
**WeeklyDays** | **[]String** | Scheduled days of the week for execution | [optional] 
**WeeklyTimes** | **[]String** | Scheduled execution times of a weekly schedule | [optional] 
**MonthlyScheduleType** | **String** | Type of a monthly schedule, such as specific dates or relative dates. | [optional] 
**MonthlyDates** | **[]String** | Days of the month of a monthly schedule. | [optional] 
**MonthlyTimes** | **[]String** | Scheduled execution times of a monthly schedule. | [optional] 
**MonthlyRelativeDates** | **[]AnyType** | Relative dates of a monthly schedule, such as the first Monday of the month. | [optional] 
**YearlyScheduleType** | **String** | Type of a yearly schedule, such as specific dates or relative dates. | [optional] 
**YearlyMonths** | **[]String** | Months of a yearly schedule. | [optional] 
**YearlyDates** | **[]String** | Days of the month of a yearly schedule. | [optional] 
**YearlyTimes** | **[]String** | Scheduled execution times | [optional] 
**YearlyRelativeMonths** | **[]String** | Months of a yearly schedule with relative dates. | [optional] 
**YearlyRelativeDates** | **[]AnyType** | Relative dates of a yearly schedule, such as the first Monday of the month. | [optional] 

## Examples

- Prepare the resource
```powershell
$ScheduledAttributes = Initialize-ScheduledAttributes  -Id idn:cron-schedule `
 -IntegrationId null `
 -Frequency daily `
 -TimeZone America/Chicago `
 -CronString 0 9 * * 1 `
 -DailyTimes ["09:00"] `
 -WeeklyDays ["Monday","Thursday"] `
 -WeeklyTimes ["09:00"] `
 -MonthlyScheduleType dates `
 -MonthlyDates ["1","15"] `
 -MonthlyTimes ["09:00"] `
 -MonthlyRelativeDates [] `
 -YearlyScheduleType dates `
 -YearlyMonths ["January"] `
 -YearlyDates ["1"] `
 -YearlyTimes ["1969-12-31T09:00:00.000Z"] `
 -YearlyRelativeMonths ["January"] `
 -YearlyRelativeDates []
```

- Convert the resource to JSON
```powershell
$ScheduledAttributes | ConvertTo-JSON
```


[[Back to top]](#) 

