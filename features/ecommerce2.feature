Feature: Ecommerce
@Sanity
  Scenario: place an order and check the details
    Given login the demo application with "preethi.medanki@gmail.com" and "sony21#"
    Then Errormessage should be displayed

@Parameterization
Scenario Outline: Login with different data
    Given login the application with different correct credentials "<username>" and "<password>"
    Then Logout  should be displayed

Examples:
| username                   |  password     |
| preethi.medanki@gmail.com  |  Preethi21#   |
| Candy.m@tricentis.com      |  Tosca123!    |
| Kiwi.m@tricentis.com       |  Tosca1234!   |


