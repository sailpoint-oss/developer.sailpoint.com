# SavedSearchDetail

# SavedSearchDetail


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**created** | **datetime** | A date-time in ISO-8601 format | [optional] 
**modified** | **datetime** | A date-time in ISO-8601 format | [optional] 
**indices** | **[]Index** | The names of the Elasticsearch indices in which to search.  | [required]
**columns** | **map[string]List[Column]** | The columns to be returned (specifies the order in which they will be presented) for each document type.  The currently supported document types are: _accessprofile_, _accountactivity_, _account_, _aggregation_, _entitlement_, _event_, _identity_, and _role_.  | [optional] 
**query** | **str** | The search query using Elasticsearch [Query String Query](https://www.elastic.co/guide/en/elasticsearch/reference/5.2/query-dsl-query-string-query.html#query-string) syntax from the Query DSL.  | [required]
**fields** | **[]str** | The fields to be searched against in a multi-field query.  | [optional] 
**order_by** | **map[string]List[str]** | Sort by index. This takes precedence over the `sort` property.  | [optional] 
**sort** | **[]str** | The fields to be used to sort the search results.  | [optional] 
**filters** | [**map[string]Savedsearchfilter**](savedsearchfilter) | The filters to be applied for each filtered field name. The key is the field name. | [optional] 
\}

## Example

```python
from sailpoint.saved_search.models.saved_search_detail import SavedSearchDetail

saved_search_detail = SavedSearchDetail(
created='2018-06-25T20:22:28.104Z',
modified='2018-06-25T20:22:28.104Z',
indices=["identities"],
columns={"identity":[{"field":"displayName","header":"Display Name"},{"field":"e-mail","header":"Work Email"}]},
query='@accounts(disabled:true)',
fields=["disabled"],
order_by={"identity":["lastName","firstName"],"role":["name"]},
sort=["displayName"],
filters={"attributes.cloudAuthoritativeSource":{"type":"EXISTS","exclude":true},"accessCount":{"type":"RANGE","range":{"lower":{"value":"3"}}},"created":{"type":"RANGE","range":{"lower":{"value":"2019-12-01","inclusive":true},"upper":{"value":"2020-01-01"}}},"source.name":{"type":"TERMS","terms":["HR Employees","Corporate Active Directory"],"exclude":true},"protected":{"type":"TERMS","terms":["true"]}}
)

```
[[Back to top]](#) 

