# AccountDeleteConfigDtoApprovalConfig

# AccountDeleteConfigDtoApprovalConfig

Approval settings for account deletion requests. This is null when no approval settings are stored.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approvers** | **str** | Comma-separated list of the approvers of an account deletion request, in order. Values can be `manager`, `sourceOwner`, `accountOwner` and `workgroup:{workgroupId}`. | [optional] 
**comments** |  **Enum** [  'ALL',    'APPROVAL',    'REJECTION',    'OFF' ] | Specifies when a comment is required: for all decisions (ALL), only to approve (APPROVAL), only to reject (REJECTION), or never (OFF). | [optional] 
\}

## Example

```python
from sailpoint.sources.models.account_delete_config_dto_approval_config import AccountDeleteConfigDtoApprovalConfig

account_delete_config_dto_approval_config = AccountDeleteConfigDtoApprovalConfig(
approvers='manager,sourceOwner',
comments='OFF'
)

```
[[Back to top]](#) 

