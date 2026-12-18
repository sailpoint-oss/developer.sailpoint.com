# ProcessingDetails

# ProcessingDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Date** | **System.DateTime** | When the processing failed. | [optional] 
**Stage** | **String** | The processing stage in which the failure happened. | [optional] 
**RetryCount** | **Int32** | How many times processing was retried. | [optional] 
**VarStackTrace** | **String** | Stack trace of the processing error. | [optional] 
**Message** | **String** | Message of the processing error. | [optional] 

## Examples

- Prepare the resource
```powershell
$ProcessingDetails = Initialize-ProcessingDetails  -Date 2018-06-25T20:22:28.104Z `
 -Stage In Process `
 -RetryCount 0 `
 -VarStackTrace <stack trace> `
 -Message <message>
```

- Convert the resource to JSON
```powershell
$ProcessingDetails | ConvertTo-JSON
```


[[Back to top]](#) 

