# Reassignment

# Reassignment


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**var_from** | [**CertificationReference**](certification-reference) |  | [optional] 
**comment** | **str** | The comment entered when the Certification was reassigned | [optional] 
**reassignment_trail_dtos** | [**[]ReassignmentTrailDTO**](reassignment-trail-dto) | Reassignment trails that lead to self certification identity | [optional] 
\}

## Example

```python
from sailpoint.certifications.models.reassignment import Reassignment

reassignment = Reassignment(
var_from=sailpoint.certifications.models.certification_reference.Certification Reference(
                    id = 'ef38f94347e94562b5bb8424a56397d8', 
                    name = 'Certification Name', 
                    type = 'CERTIFICATION', 
                    reviewer = sailpoint.certifications.models.reviewer.Reviewer(
                        id = 'ef38f94347e94562b5bb8424a56397d8', 
                        name = 'Reviewer Name', 
                        email = 'reviewer@test.com', 
                        type = 'IDENTITY', 
                        created = '2018-06-25T20:22:28.104Z', 
                        modified = '2018-06-25T20:22:28.104Z', ), ),
comment='Reassigned for a reason',
reassignment_trail_dtos={"previousOwner":"ef38f94347e94562b5bb8424a56397d8","newOwner":"ef38f94347e94562b5bb8424a56397a3","reassignmentType":"AUTOMATIC_REASSIGNMENT"}
)

```
[[Back to top]](#) 

