# SourceAccountsFile

# SourceAccountsFile

The last accounts file that was uploaded to the source for a delimited file aggregation. This is null when no accounts file was uploaded.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Name of the uploaded file. | [optional] 
**key** | **str** | Storage key of the uploaded file. | [optional] 
**upload_time** | **datetime** | Date-time when the file was uploaded. | [optional] 
**expiry** | **str** | Date-time when the stored file expires. This is null when the file does not expire. The value can have no seconds, for example `2026-08-22T00:00Z`. | [optional] 
**expired** | **bool** | True if the stored file has expired. | [optional] [default to False]
**bucket** | **str** | Storage bucket of the file. This is null when the default bucket is used. | [optional] 
\}

## Example

```python
from sailpoint.sources.models.source_accounts_file import SourceAccountsFile

source_accounts_file = SourceAccountsFile(
name='employees.csv',
key='acme/flatFiles/2c91808475bde8030175e1f6c74d680d-account-feed.csv',
upload_time='2025-12-11T15:54:48.272551Z',
expiry='2026-08-22T00:00Z',
expired=False,
bucket=''
)

```
[[Back to top]](#) 

