# MachineIdentityDtoOwnersPrimaryIdentity

# MachineIdentityDtoOwnersPrimaryIdentity

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **DtoType** |  | [optional] 
**Id** | **String** | ID of the object to which this reference applies | [optional] 
**Name** | **String** | Human-readable display name of the object to which this reference applies | [optional] 

## Examples

- Prepare the resource
```powershell
$MachineIdentityDtoOwnersPrimaryIdentity = Initialize-MachineIdentityDtoOwnersPrimaryIdentity  -Type null `
 -Id 2c91808568c529c60168cca6f90c1313 `
 -Name William Wilson
```

- Convert the resource to JSON
```powershell
$MachineIdentityDtoOwnersPrimaryIdentity | ConvertTo-JSON
```


[[Back to top]](#) 

