# SavedSearch

# SavedSearch

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | The name of the saved search.  | [optional] 
**Description** | **String** | The description of the saved search.  | [optional] 
**Created** | **System.DateTime** | A date-time in ISO-8601 format | [optional] 
**Modified** | **System.DateTime** | A date-time in ISO-8601 format | [optional] 
**Indices** | **[]Index** | The names of the Elasticsearch indices in which to search.  | [required]
**Columns** | **map[string]Column[]** | The columns to be returned (specifies the order in which they will be presented) for each document type.  The currently supported document types are: _accessprofile_, _accountactivity_, _account_, _aggregation_, _entitlement_, _event_, _identity_, and _role_.  | [optional] 
**Query** | **String** | The search query using Elasticsearch [Query String Query](https://www.elastic.co/guide/en/elasticsearch/reference/5.2/query-dsl-query-string-query.html#query-string) syntax from the Query DSL.  | [required]
**Fields** | **[]String** | The fields to be searched against in a multi-field query.  | [optional] 
**OrderBy** | **map[string]String[]** | Sort by index. This takes precedence over the `sort` property.  | [optional] 
**Sort** | **[]String** | The fields to be used to sort the search results.  | [optional] 
**Filters** | [**map[string]Savedsearchfilter**](savedsearchfilter) | The filters to be applied for each filtered field name. The key is the field name. | [optional] 
**Id** | **String** | The saved search ID.  | [optional] 
**Owner** | [**TypedReference**](typed-reference) |  | [optional] 
**OwnerId** | **String** | The ID of the identity that owns this saved search. | [optional] 
**Public** | **Boolean** | Whether this saved search is visible to anyone but the owner. This field will always be false as there is no way to set a saved search as public at this time. | [optional] [default to $false]

## Examples

- Prepare the resource
```powershell
$SavedSearch = Initialize-SavedSearch  -Name Disabled accounts `
 -Description Disabled accounts `
 -Created 2018-06-25T20:22:28.104Z `
 -Modified 2018-06-25T20:22:28.104Z `
 -Indices [identities] `
 -Columns {identity=[{field=displayName, header=Display Name}, {field=e-mail, header=Work Email}]} `
 -Query @accounts(disabled:true) `
 -Fields [disabled] `
 -OrderBy {identity=[lastName, firstName], role=[name]} `
 -Sort [displayName] `
 -Filters {attributes.cloudAuthoritativeSource={type=EXISTS, exclude=true}, accessCount={type=RANGE, range={lower={value=3}}}, created={type=RANGE, range={lower={value=2019-12-01, inclusive=true}, upper={value=2020-01-01}}}, source.name={type=TERMS, terms=[HR Employees, Corporate Active Directory], exclude=true}, protected={type=TERMS, terms=[true]}} `
 -Id 0de46054-fe90-434a-b84e-c6b3359d0c64 `
 -Owner null `
 -OwnerId 2c91808568c529c60168cca6f90c1313 `
 -Public false
```

- Convert the resource to JSON
```powershell
$SavedSearch | ConvertTo-JSON
```


[[Back to top]](#) 

