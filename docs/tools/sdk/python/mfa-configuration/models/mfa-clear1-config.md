# MfaClear1Config

# MfaClear1Config

Configuration of the CLEAR1 MFA method. At least one of `knownUserKeyFlowConfig` or `establishIdentityFlowConfig` must be configured.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**mfa_method** | **str** | Mfa method name. Null when the CLEAR1 method was never configured. | [required]
**enabled** | **bool** | If MFA method is enabled. | [optional] [default to False]
**api_key** | **str** | **Secret.** The API key for authenticating requests to the CLEAR1 provider. This field is always required in a PUT request, regardless of whether the MFA method is enabled. Responses mask this value. A GET response contains null when the CLEAR1 method was never configured. | [required]
**known_user_key_flow_config** | [**Mfaclear1knownuserkeyflowconfig**](mfaclear1knownuserkeyflowconfig) |  | [optional] 
**establish_identity_flow_config** | [**Mfaclear1establishedidentityflowconfig**](mfaclear1establishedidentityflowconfig) |  | [optional] 
\}

## Example

```python
from sailpoint.mfa_configuration.models.mfa_clear1_config import MfaClear1Config

mfa_clear1_config = MfaClear1Config(
mfa_method='clear1',
enabled=True,
api_key='s******O',
known_user_key_flow_config=sailpoint.mfa_configuration.models.mfaclear1knownuserkeyflowconfig.Mfaclear1knownuserkeyflowconfig(
                    enabled = True, 
                    project_id = '', 
                    identity_attribute = '', ),
establish_identity_flow_config=sailpoint.mfa_configuration.models.mfaclear1establishedidentityflowconfig.Mfaclear1establishedidentityflowconfig(
                    enabled = True, 
                    project_id = '', 
                    user_profile_matching_attributes = sailpoint.mfa_configuration.models.mfaclear1userprofilematchingattributes.Mfaclear1userprofilematchingattributes(
                        first_name = '', 
                        last_name = '', 
                        dob = '', 
                        email = '', 
                        phone = '', 
                        line1 = '', 
                        line2 = '', 
                        city = '', 
                        state = '', 
                        postal_code = '', 
                        country = '', ), )
)

```
[[Back to top]](#) 

