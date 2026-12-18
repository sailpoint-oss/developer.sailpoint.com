# AuthProfile

# AuthProfile


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tenant** | **str** | Name of the tenant that the Authentication Profile belongs to. | [optional] 
**id** | **str** | ID of the Authentication Profile. | [optional] 
**name** | **str** | Authentication Profile name. | [optional] 
**off_network** | **bool** | Use it to block access from off network. | [optional] [default to False]
**untrusted_geography** | **bool** | Use it to block access from untrusted geoographies. | [optional] [default to False]
**application_id** | **str** | Application ID. | [optional] 
**application_name** | **str** | Application name. | [optional] 
**type** |  **Enum** [  'BLOCK',    'MFA',    'NON_PTA',    'PTA' ] | Type of the Authentication Profile. | [optional] 
**strong_auth_login** | **bool** | Use it to enable strong authentication. | [optional] [default to False]
**auth_configs** | [**[]AuthProfileAuthConfigsInner**](auth-profile-auth-configs-inner) | The authentication configurations of the Authentication Profile. Each item has a `type`. The other fields of an item depend on its type. This field cannot be changed with PATCH. | [optional] 
\}

## Example

```python
from sailpoint.auth_profile.models.auth_profile import AuthProfile

auth_profile = AuthProfile(
tenant='test-tenant',
id='2c91808458ae7a4f0158b1bbf8af0628',
name='EndToEnd-Profile',
off_network=True,
untrusted_geography=True,
application_id='2c91808458ae7a4f0158b1bbf8af0628',
application_name='EndToEnd-Source',
type='PTA',
strong_auth_login=True,
auth_configs=[{"type":"PTA","applicationId":"2c91808458ae7a4f0158b1bbf8af0628","applicationName":"EndToEnd-Source"}]
)

```
[[Back to top]](#) 

