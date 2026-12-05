# JITActivationConfigResourcePatchOperation

# JITActivationConfigResourcePatchOperation

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**op** | **(optional)** `string` | Operation type. Defaults to replace when omitted. Any other value is rejected. | [default to OpEnum_Replace]
**path** | `string` | JSON Pointer-style field to replace. Ticket and notification accept different paths. A path for the other config type is rejected.  | [default to undefined]
**value** | `JITActivationConfigResourcePatchOperationValue` |  | [default to undefined]

