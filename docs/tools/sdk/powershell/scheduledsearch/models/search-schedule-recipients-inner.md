# SearchScheduleRecipientsInner

# SearchScheduleRecipientsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** |  **Enum** [  "IDENTITY" ] | The type of object being referenced | [required]
**Id** | **String** | The ID of the referenced object | [required]
**Name** | **String** | The name of the identity. The API adds it to responses; it is ignored in requests. It is null when the API cannot find the identity, for example in the response to a create request. | [optional] [readonly] 

## Examples

- Prepare the resource
```powershell
$SearchScheduleRecipientsInner = Initialize-SearchScheduleRecipientsInner  -Type IDENTITY `
 -Id 2c9180867624cbd7017642d8c8c81f67 `
 -Name john.doe
```

- Convert the resource to JSON
```powershell
$SearchScheduleRecipientsInner | ConvertTo-JSON
```


[[Back to top]](#) 

