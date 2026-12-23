# TransformRead

# TransformRead


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Unique name of this transform | [required]
**type** |  **Enum** [  'accountAttribute',    'base64Decode',    'base64Encode',    'concat',    'conditional',    'dateCompare',    'dateFormat',    'dateMath',    'decomposeDiacriticalMarks',    'e164phone',    'firstValid',    'rule',    'identityAttribute',    'indexOf',    'iso3166',    'lastIndexOf',    'leftPad',    'lookup',    'lower',    'normalizeNames',    'randomAlphaNumeric',    'randomNumeric',    'reference',    'replaceAll',    'replace',    'rightPad',    'split',    'static',    'substring',    'trim',    'upper',    'usernameGenerator',    'uuid',    'displayName',    'rfc5646' ] | The type of transform operation | [required]
**attributes** | **map[string]object** | Meta-data about the transform. Values in this map are specific to the type of transform to be executed. The service stores this map as given (a free-form JSON object), so it can also contain extra keys, for example the named variables of a `static` transform. The schemas below document the known attributes for each transform type. Types that need no attributes (for example `lower`, `upper`, `trim` or `iso3166`) can have null attributes. | [required]
**id** | **str** | Unique ID of this transform | [required]
**internal** | **bool** | Indicates whether this is an internal SailPoint-created transform or a customer-created transform | [required][default to False]
\}

## Example

```python
from sailpoint.transforms.models.transform_read import TransformRead

transform_read = TransformRead(
name='Timestamp To Date',
type='dateFormat',
attributes={ },
id='2cd78adghjkja34jh2b1hkjhasuecd',
internal=False
)

```
[[Back to top]](#) 

