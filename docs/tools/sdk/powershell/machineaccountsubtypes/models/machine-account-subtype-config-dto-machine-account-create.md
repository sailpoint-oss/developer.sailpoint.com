# MachineAccountSubtypeConfigDtoMachineAccountCreate

# MachineAccountSubtypeConfigDtoMachineAccountCreate

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AccountCreateEnabled** | **Boolean** | Specifies if the creation of machine accounts is allowed for this subtype. | [optional] [default to $false]
**ApprovalRequired** | **Boolean** | Specifies if approval is required for machine account creation requests for this subtype. | [optional] [default to $false]
**FormId** | **String** | Id of the form linked to subtype. Null when no form is linked. | [optional] 
**EntitlementId** | **String** | Id of the system created entitlement upon enabling account creation for this subtype. Null until account creation is enabled. | [optional] 
**PasswordSetting** |  **Enum** [  "DO_NOT_SET_PASSWORD",    "SET_TO_EXISTING_ATTRIBUTE",    "SET_TO_NEW_ATTRIBUTE" ] | This is required before enabling the account creation to true. Default value will be null. | [optional] 
**PasswordAttribute** | **String** | Name of the account attribute from the source's schema or new custom attribute to use when password settings is enabled. Null when no password attribute is set. | [optional] 
**ApprovalConfig** | [**MachineSubtypeApprovalConfig**](machine-subtype-approval-config) |  | [optional] 
**Policy** | **SystemCollectionsHashtable** | Not used by this API and always null. Read and change the machine account create provisioning policy of the subtype with the subtype provisioning policy API (`/source-subtypes/v2/{id}/provisioning-policy`). | [optional] [readonly] 

## Examples

- Prepare the resource
```powershell
$MachineAccountSubtypeConfigDtoMachineAccountCreate = Initialize-MachineAccountSubtypeConfigDtoMachineAccountCreate  -AccountCreateEnabled true `
 -ApprovalRequired true `
 -FormId 4f1bb61b-a0ab-4c0a-b9fb-20f44407b75a `
 -EntitlementId 858d2151-ff19-464b-ae0d-6938b3af2baf `
 -PasswordSetting SET_TO_EXISTING_ATTRIBUTE `
 -PasswordAttribute accountName `
 -ApprovalConfig null `
 -Policy null
```

- Convert the resource to JSON
```powershell
$MachineAccountSubtypeConfigDtoMachineAccountCreate | ConvertTo-JSON
```


[[Back to top]](#) 

