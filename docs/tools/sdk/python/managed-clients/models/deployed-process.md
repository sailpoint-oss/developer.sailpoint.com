# DeployedProcess

# DeployedProcess

A process that is deployed on the Managed Client. The client reports these values; extra keys reported by the client are returned as they are.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Name of the deployed process. | [optional] 
**version** | **str** | Version of the deployed process. | [optional] 
**status** | **str** | Status of the deployed process, as reported by the client. | [optional] 
**update_version** | **str** | Version that the process is being updated to, if an update is pending. | [optional] 
\}

## Example

```python
from sailpoint.managed_clients.models.deployed_process import DeployedProcess

deployed_process = DeployedProcess(
name='ccg',
version='1068',
status='RUNNING',
update_version='1069'
)

```
[[Back to top]](#) 

