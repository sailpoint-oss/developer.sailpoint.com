# MfaDuoConfig

# MfaDuoConfig


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**mfa_method** | **str** | Mfa method name | [optional] 
**enabled** | **bool** | If MFA method is enabled. | [optional] [default to False]
**host** | **str** | The server host name or IP address of the MFA provider. | [optional] 
**access_key** | **str** | **Secret.** The secret key for authenticating requests to the MFA provider. Responses always mask this value: they show only its first and last character, for example `q******y`. In a PUT request, a masked value keeps the access key that is stored already. If the value is missing, the service generates one. | [optional] 
**identity_attribute** | **str** | Optional. The name of the attribute for mapping IdentityNow identity to the MFA provider. | [optional] 
**secret_key** | **str** | **Secret.** The Duo secret key (skey) of the Duo Web SDK application. Required in a PUT request. Responses always mask this value: they show only its first and last character, for example `1******B`. In a PUT request, a masked value keeps the secret key that is stored already. | [optional] 
**integration_key** | **str** | The Duo integration key (ikey) of the Duo Web SDK application. Required in a PUT request. | [optional] 
\}

## Example

```python
from sailpoint.mfa_configuration.models.mfa_duo_config import MfaDuoConfig

mfa_duo_config = MfaDuoConfig(
mfa_method='duo-web',
enabled=True,
host='example.com',
access_key='q******y',
identity_attribute='email',
secret_key='1******B',
integration_key='DI1234567890ABCDEFGH'
)

```
[[Back to top]](#) 

