# Savedsearchfilter

# Savedsearchfilter

A filter on one field of a saved search.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** |  **Enum** [  'OR',    'EXISTS',    'RANGE',    'TERMS',    'TEXT' ] | Type of the filter. Additional values may be added in the future without notice. | [optional] 
**filters** | [**[]Savedsearchfilter**](savedsearchfilter) | Filters that are combined by an `OR` filter. This is null for other filter types. | [optional] 
**range** | [**SavedsearchfilterRange**](savedsearchfilter-range) |  | [optional] 
**terms** | **[]str** | The terms to be filtered. This is null when the filter type is not `TERMS`. | [optional] 
**match_any** | **bool** | Indicates whether a document matches when it matches any of the terms. | [optional] [default to False]
**exclude** | **bool** | Indicates if the filter excludes results. | [optional] [default to False]
\}

## Example

```python
from sailpoint.saved_search.models.savedsearchfilter import Savedsearchfilter

savedsearchfilter = Savedsearchfilter(
type='RANGE',
filters=[
                    sailpoint.saved_search.models.savedsearchfilter.Savedsearchfilter(
                        type = 'RANGE', 
                        filters = [
                            sailpoint.saved_search.models.savedsearchfilter.Savedsearchfilter(
                                type = 'RANGE', 
                                range = sailpoint.saved_search.models.savedsearchfilter_range.Savedsearchfilter_range(
                                    lower = null, 
                                    upper = null, ), 
                                terms = ["HR Employees","Corporate Active Directory"], 
                                match_any = False, 
                                exclude = False, )
                            ], 
                        range = sailpoint.saved_search.models.savedsearchfilter_range.Savedsearchfilter_range(
                            lower = null, 
                            upper = null, ), 
                        terms = ["HR Employees","Corporate Active Directory"], 
                        match_any = False, 
                        exclude = False, )
                    ],
range=sailpoint.saved_search.models.savedsearchfilter_range.Savedsearchfilter_range(
                    lower = null, 
                    upper = null, ),
terms=["HR Employees","Corporate Active Directory"],
match_any=False,
exclude=False
)

```
[[Back to top]](#) 

