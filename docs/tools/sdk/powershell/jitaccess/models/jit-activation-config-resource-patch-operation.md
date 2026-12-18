# JITActivationConfigResourcePatchOperation

# JITActivationConfigResourcePatchOperation

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Op** |  **Enum** [  "replace" ] | Operation type. Defaults to replace when omitted. Any other value is rejected. | [optional] [default to "replace"]
**Path** |  **Enum** [  "/name",    "/authenticationType",    "/integrationType",    "/ticketType",    "/connectionType",    "/serviceNowUrl",    "/enabled",    "/sendTo",    "/identities",    "/governanceGroups" ] | JSON Pointer-style field to replace. Ticket and notification accept different paths. A path for the other config type is rejected.  | [required]
**Value** | [**JITActivationConfigResourcePatchOperationValue**](jit-activation-config-resource-patch-operation-value) |  | [required]

## Examples

- Prepare the resource
```powershell
$JITActivationConfigResourcePatchOperation = Initialize-JITActivationConfigResourcePatchOperation  -Op replace `
 -Path /name `
 -Value null
```

- Convert the resource to JSON
```powershell
$JITActivationConfigResourcePatchOperation | ConvertTo-JSON
```


[[Back to top]](#) 

