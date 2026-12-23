# AuthProfileAuthConfigsInner

# AuthProfileAuthConfigsInner


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'BLOCK',    'MFA',    'NON_PTA',    'PTA' ] | Type of the authentication configuration. | [optional] [readonly] 
**off_network** | **bool** | Only for type `BLOCK`. Blocks access from off network. | [optional] [default to False]
**untrusted_geography** | **bool** | Only for type `BLOCK`. Blocks access from untrusted geographies. | [optional] [default to False]
**strong_auth_login** | **bool** | Only for type `MFA`. Enables strong authentication. | [optional] [default to False]
**application_id** | **str** | Only for type `PTA`. ID of the source that is used for pass-through authentication. | [optional] 
**application_name** | **str** | Only for type `PTA`. Name of the source that is used for pass-through authentication. | [optional] 
**public_key** | **str** | Only for type `PTA`. The public key of the pass-through authentication source, in PEM format. Present only when the source has a public key. | [optional] 
\}

## Example

```python
from sailpoint.auth_profile.models.auth_profile_auth_configs_inner import AuthProfileAuthConfigsInner

auth_profile_auth_configs_inner = AuthProfileAuthConfigsInner(
type='PTA',
off_network=False,
untrusted_geography=False,
strong_auth_login=False,
application_id='2c91808458ae7a4f0158b1bbf8af0628',
application_name='EndToEnd-Source',
public_key='-----BEGIN PUBLIC KEY-----MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA1w8cMgOCr3330mxZw7gO-----END PUBLIC KEY-----'
)

```
[[Back to top]](#) 

