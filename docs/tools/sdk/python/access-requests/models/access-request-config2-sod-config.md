# AccessRequestConfig2SodConfig

# AccessRequestConfig2SodConfig

Separation of Duties (SoD) request-blocking configuration. This object is omitted when it is not set or when the SoD blocking feature is not enabled for the tenant.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**block_request_on_isc_violations** | **bool** | If this is true, access requests that cause an Identity Security Cloud SoD policy violation are blocked. | [optional] [default to False]
**block_request_on_arm_violations** | **bool** | If this is true, access requests that cause an Access Risk Management (ARM) SoD violation are blocked. | [optional] [default to False]
**block_request_on_sapgrc_violations** | **bool** | If this is true, access requests that cause an SAP GRC SoD violation are blocked. | [optional] [default to False]
\}

## Example

```python
from sailpoint.access_requests.models.access_request_config2_sod_config import AccessRequestConfig2SodConfig

access_request_config2_sod_config = AccessRequestConfig2SodConfig(
block_request_on_isc_violations=False,
block_request_on_arm_violations=False,
block_request_on_sapgrc_violations=False
)

```
[[Back to top]](#) 

