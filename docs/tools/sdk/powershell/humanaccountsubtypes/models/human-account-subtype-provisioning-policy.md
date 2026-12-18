# HumanAccountSubtypeProvisioningPolicy

# HumanAccountSubtypeProvisioningPolicy

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **String** | Unique identifier of the provisioning policy. Set by the service; not accepted on create. | [optional] [readonly] 
**SubtypeId** | **String** | ID of the human account subtype that owns this policy. Set by the service; not accepted on create. | [optional] [readonly] 
**Name** | **String** | Name of the provisioning policy. A blank name on create defaults to the subtype's display name. | [optional] 
**Description** | **String** | Description of the provisioning policy. | [optional] 
**UsageType** |  **Enum** [  "CREATE" ] | Usage type of the policy. This API stores only `CREATE`. | [optional] [default to "CREATE"]
**Fields** | [**[]FieldDetailsDto**](field-details-dto) | Fields in the provisioning policy. Field order is not semantically meaningful. | [optional] 

## Examples

- Prepare the resource
```powershell
$HumanAccountSubtypeProvisioningPolicy = Initialize-HumanAccountSubtypeProvisioningPolicy  -Id 54f626b4-c9d8-4f7e-b768-046c20583abb `
 -SubtypeId 38453251-6be2-5f8f-df93-5ce19e295838 `
 -Name Create Contractor Account `
 -Description Fields used when creating an account for this human account subtype `
 -UsageType CREATE `
 -Fields null
```

- Convert the resource to JSON
```powershell
$HumanAccountSubtypeProvisioningPolicy | ConvertTo-JSON
```


[[Back to top]](#) 

