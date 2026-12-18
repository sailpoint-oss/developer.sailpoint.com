# CreatePersonalAccessTokenResponse

# CreatePersonalAccessTokenResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The ID of the personal access token (to be used as the username for Basic Auth). | [required]
**secret** | **str** | **Secret.** The secret of the personal access token (to be used as the password for Basic Auth). The API returns it only in this response. Store it in a safe place. | [required]
**scope** | **[]str** | Scopes of the personal  access token. | [required]
**name** | **str** | The name of the personal access token. Cannot be the same as other personal access tokens owned by a user. | [required]
**owner** | [**PatOwner**](pat-owner) |  | [required]
**created** | **datetime** | The date and time, down to the millisecond, when this personal access token was created. | [required]
**access_token_validity_seconds** | **int** | Number of seconds an access token is valid when generated using this Personal Access Token. If no value is specified, the token will be created with the default value of 43200. | [required]
**expiration_date** | **datetime** | Date and time, down to the millisecond, when this personal access token will expire. If not provided, the token will expire 6 months after its creation date. The value must be a valid date-time string between the current date and 6 months from the creation date. | [required]
**user_aware_token_never_expires** | **bool** | Indicates that the user who created this personal access token acknowledged that the token never expires. `true` when the token was created without an `expirationDate`. | [optional] [default to False]
**integration_id** | **str** | ID of the vendor integration that the personal access token belongs to. Null when the token does not belong to a vendor integration. | [optional] 
**send_notifications** | **bool** | Indicates whether notifications are sent about this personal access token, for example before it expires. | [optional] [default to False]
\}

## Example

```python
from sailpoint.personal_access_tokens.models.create_personal_access_token_response import CreatePersonalAccessTokenResponse

create_personal_access_token_response = CreatePersonalAccessTokenResponse(
id='86f1dc6fe8f54414950454cbb11278fa',
secret='1d1bef2b9f426383447f64f69349fc7cac176042578d205c256ba3f37c59adb9',
scope=["demo:personal-access-token-scope:first","demo:personal-access-token-scope:second"],
name='NodeJS Integration',
owner=sailpoint.personal_access_tokens.models.pat_owner.Pat Owner(
                    type = 'IDENTITY', 
                    id = '2c9180a46faadee4016fb4e018c20639', 
                    name = 'Support', ),
created='2017-07-11T18:45:37.098Z',
access_token_validity_seconds=36900,
expiration_date='2018-01-11T18:45:37.098Z',
user_aware_token_never_expires=False,
integration_id='',
send_notifications=False
)

```
[[Back to top]](#) 

