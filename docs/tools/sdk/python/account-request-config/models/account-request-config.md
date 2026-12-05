# AccountRequestConfig

# AccountRequestConfig

Who may submit a standalone human account request.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**allow_request_for_self** | **bool** | When true, a user can request a new human account for themselves. | [optional] [default to False]
**request_on_behalf_of_config** | [**AccountRequestConfigRequestOnBehalfOfConfig**](account-request-config-request-on-behalf-of-config) |  | [optional] 
\}

## Example

```python
from sailpoint.account_request_config.models.account_request_config import AccountRequestConfig

account_request_config = AccountRequestConfig(
allow_request_for_self=False,
request_on_behalf_of_config=sailpoint.account_request_config.models.account_request_config_request_on_behalf_of_config.AccountRequestConfig_requestOnBehalfOfConfig(
                    allow_request_on_behalf_of_anyone_by_anyone = False, 
                    allow_request_on_behalf_of_employee_by_manager = False, )
)

```
[[Back to top]](#) 

