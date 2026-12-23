# AccountDeleteConfigDto

# AccountDeleteConfigDto

detailed information about account delete approval config

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**approval_required** | **bool** | Specifies if an account deletion request requires approval. | [optional] [default to False]
**approval_config** | [**AccountDeleteConfigDtoApprovalConfig**](account-delete-config-dto-approval-config) |  | [optional] 
\}

## Example

```python
from sailpoint.sources.models.account_delete_config_dto import AccountDeleteConfigDto

account_delete_config_dto = AccountDeleteConfigDto(
approval_required=True,
approval_config=sailpoint.sources.models.account_delete_config_dto_approval_config.AccountDeleteConfigDto_approvalConfig(
                    approvers = 'manager,sourceOwner', 
                    comments = 'OFF', )
)

```
[[Back to top]](#) 

