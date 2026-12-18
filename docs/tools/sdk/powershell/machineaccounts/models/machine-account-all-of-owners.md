# MachineAccountAllOfOwners

# MachineAccountAllOfOwners

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Primary** | [**BaseReferenceDto**](base-reference-dto) | The identity selected as the primary owner. | [optional] 
**Secondary** | [**[]BaseReferenceDto**](base-reference-dto) | The secondary owners. Entries are either up to ten identities (type `IDENTITY`) or one governance group (type `GOVERNANCE_GROUP`), not both. | [optional] 

## Examples

- Prepare the resource
```powershell
$MachineAccountAllOfOwners = Initialize-MachineAccountAllOfOwners  -Primary null `
 -Secondary [{"id":"2c9180858082150f0180893dbaf44202","type":"IDENTITY","name":"Jane Doe"}]
```

- Convert the resource to JSON
```powershell
$MachineAccountAllOfOwners | ConvertTo-JSON
```


[[Back to top]](#) 

