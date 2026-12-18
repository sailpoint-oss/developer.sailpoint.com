# CorrelationConfigAttributeAssignmentsInner

# CorrelationConfigAttributeAssignmentsInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Property** | **String** | The property of the attribute assignment. | [optional] 
**Value** | **String** | The value of the attribute assignment. | [optional] 
**Operation** |  **Enum** [  "EQ" ] | The operation of the attribute assignment. | [optional] 
**Complex** | **Boolean** | Whether or not the it's a complex attribute assignment. | [optional] [default to $false]
**IgnoreCase** | **Boolean** | Whether or not the attribute assignment should ignore case. | [optional] [default to $false]
**MatchMode** |  **Enum** [  "ANYWHERE",    "START",    "END" ] | The match mode of the attribute assignment. This is null when no match mode is set. | [optional] 
**FilterString** | **String** | The filter string of the attribute assignment. This is null for a simple (not complex) assignment. | [optional] 
**Sequence** | **Int32** | Position of the attribute assignment in the list, starting at 1. | [optional] [readonly] 

## Examples

- Prepare the resource
```powershell
$CorrelationConfigAttributeAssignmentsInner = Initialize-CorrelationConfigAttributeAssignmentsInner  -Property first_name `
 -Value firstName `
 -Operation EQ `
 -Complex false `
 -IgnoreCase false `
 -MatchMode ANYWHERE `
 -FilterString first_name == "John" `
 -Sequence 1
```

- Convert the resource to JSON
```powershell
$CorrelationConfigAttributeAssignmentsInner | ConvertTo-JSON
```


[[Back to top]](#) 

