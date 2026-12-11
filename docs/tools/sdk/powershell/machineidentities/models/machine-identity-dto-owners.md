# MachineIdentityDtoOwners

# MachineIdentityDtoOwners

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**PrimaryIdentity** | [**MachineIdentityDtoOwnersPrimaryIdentity**](machine-identity-dto-owners-primary-identity) |  | [optional] 
**SecondaryIdentities** | [**[]BaseReferenceDto**](base-reference-dto) | Defines the identities which are selected as secondary owners | [optional] 

## Examples

- Prepare the resource
```powershell
$MachineIdentityDtoOwners = Initialize-MachineIdentityDtoOwners  -PrimaryIdentity null `
 -SecondaryIdentities null
```

- Convert the resource to JSON
```powershell
$MachineIdentityDtoOwners | ConvertTo-JSON
```


[[Back to top]](#) 

