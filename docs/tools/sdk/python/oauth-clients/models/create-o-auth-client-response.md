# CreateOAuthClientResponse

# CreateOAuthClientResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | ID of the OAuth client | [required]
**secret** | **str** | **Secret.** Secret of the OAuth client. This field is only returned on the initial create call. Store it in a safe place. | [required]
**business_name** | **str** | The name of the business the API Client should belong to | [required]
**homepage_url** | **str** | The homepage URL associated with the owner of the API Client | [required]
**name** | **str** | A human-readable name for the API Client | [required]
**description** | **str** | A description of the API Client | [required]
**access_token_validity_seconds** | **int** | The number of seconds an access token generated for this API Client is valid for | [required]
**refresh_token_validity_seconds** | **int** | The number of seconds a refresh token generated for this API Client is valid for | [required]
**redirect_uris** | **[]str** | A list of the approved redirect URIs used with the authorization_code flow | [required]
**grant_types** | **[]GrantType** | A list of OAuth 2.0 grant types this API Client can be used with | [required]
**access_type** | **AccessType** |  | [required]
**type** | **ClientType** |  | [required]
**internal** | **bool** | An indicator of whether the API Client can be used for requests internal to IDN | [required]
**enabled** | **bool** | An indicator of whether the API Client is enabled for use | [required]
**strong_auth_supported** | **bool** | An indicator of whether the API Client supports strong authentication | [required]
**claims_supported** | **bool** | An indicator of whether the API Client supports the serialization of SAML claims when used with the authorization_code flow | [required]
**created** | **datetime** | The date and time, down to the millisecond, when the API Client was created | [required]
**modified** | **datetime** | The date and time, down to the millisecond, when the API Client was last updated | [required]
**last_used** | **datetime** | The date and time, down to the millisecond, when this API Client was last used to generate an access token. This timestamp does not get updated on every API Client usage, but only once a day. This property can be useful for identifying which API Clients are no longer actively used and can be removed. | [optional] 
**metadata** | **map[string]object** | Additional metadata of the API Client, as key-value pairs. Null when the API Client has no metadata. | [optional] 
**consent_required** | **bool** | An indicator of whether users must give consent before the API Client can act for them in the authorization_code flow | [optional] [default to False]
**consent_notification** | **object** | Consent notification settings of the API Client. The API returns null when no consent notification is configured. | [optional] 
**integration_id** | **str** | ID of the vendor integration that the API Client belongs to. Null when the API Client does not belong to a vendor integration. | [optional] 
**scope** | **[]str** | Scopes of the API Client. | [required]
\}

## Example

```python
from sailpoint.oauth_clients.models.create_o_auth_client_response import CreateOAuthClientResponse

create_o_auth_client_response = CreateOAuthClientResponse(
id='2c9180835d2e5168015d32f890ca1581',
secret='5c32dd9b21adb51c77794d46e71de117a1d0ddb36a7ff941fa28014ab7de2cf3',
business_name='Acme-Solar',
homepage_url='http://localhost:12345',
name='Demo API Client',
description='An API client used for the authorization_code, refresh_token, and client_credentials flows',
access_token_validity_seconds=750,
refresh_token_validity_seconds=86400,
redirect_uris=["http://localhost:12345"],
grant_types=["AUTHORIZATION_CODE","CLIENT_CREDENTIALS","REFRESH_TOKEN"],
access_type='OFFLINE',
type='CONFIDENTIAL',
internal=False,
enabled=True,
strong_auth_supported=False,
claims_supported=False,
created='2017-07-11T18:45:37.098Z',
modified='2018-06-25T20:22:28.104Z',
last_used='2017-07-11T18:45:37.098Z',
metadata={"clusterId":"76c8c576b729480d8b4c638224b6d20d"},
consent_required=False,
consent_notification=,
integration_id='',
scope=["demo:api-client-scope:first","demo:api-client-scope:second"]
)

```
[[Back to top]](#) 

