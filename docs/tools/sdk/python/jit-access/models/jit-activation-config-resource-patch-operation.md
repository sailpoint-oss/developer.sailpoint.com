# JITActivationConfigResourcePatchOperation

# JITActivationConfigResourcePatchOperation

One replace operation for a ticket or notification config row. Only replace is supported. When op is omitted, the service treats it as replace.  Ticket paths: /name, /authenticationType, /integrationType, /ticketType, /connectionType, /serviceNowUrl, /enabled. Ticket values: BASIC or OAUTH for /authenticationType, SERVICE_NOW_TICKET_LOOKUP for /integrationType, SAAS or ON_PREM for /connectionType, a non-blank name of at most 128 characters, a non-blank ticketType, and an absolute http(s) URL for /serviceNowUrl. spsParameterId, spsParameterType, and spsReferenceId cannot be patched.  Notification paths: /sendTo, /identities, /governanceGroups, /enabled. subType cannot be patched. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**op** |  **Enum** [  'replace' ] | Operation type. Defaults to replace when omitted. Any other value is rejected. | [optional] [default to 'replace']
**path** |  **Enum** [  '/name',    '/authenticationType',    '/integrationType',    '/ticketType',    '/connectionType',    '/serviceNowUrl',    '/enabled',    '/sendTo',    '/identities',    '/governanceGroups' ] | JSON Pointer-style field to replace. Ticket and notification accept different paths. A path for the other config type is rejected.  | [required]
**value** | [**JITActivationConfigResourcePatchOperationValue**](jit-activation-config-resource-patch-operation-value) |  | [required]
\}

## Example

```python
from sailpoint.jit_access.models.jit_activation_config_resource_patch_operation import JITActivationConfigResourcePatchOperation

jit_activation_config_resource_patch_operation = JITActivationConfigResourcePatchOperation(
op='replace',
path='/name',
value=
)

```
[[Back to top]](#) 

