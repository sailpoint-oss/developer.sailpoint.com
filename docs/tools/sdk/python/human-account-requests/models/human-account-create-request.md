# HumanAccountCreateRequest

# HumanAccountCreateRequest

Body of a request for a new account of a HUMAN account subtype.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**identity_id** | **str** | Id of the identity the account is requested for. | [required]
**subtype_id** | **str** | Id of the HUMAN account subtype of the account. Account creation must be enabled on this subtype. | [required]
**form_id** | **str** | Id of the form the user filled in. Omit this when the request has no form. | [optional] 
**user_input** | **map[string]object** | Input collected from the user through the form. | [optional] 
\}

## Example

```python
from sailpoint.human_account_requests.models.human_account_create_request import HumanAccountCreateRequest

human_account_create_request = HumanAccountCreateRequest(
identity_id='2c91808568c529c60168cca6f90c1313',
subtype_id='38453251-6be2-5f8f-df93-5ce19e295838',
form_id='f5dd23fe-3414-42b7-bb1c-869400ad7a10',
user_input={"department":"Engineering","location":"Austin"}
)

```
[[Back to top]](#) 

