Feature: Ecommerce
@Regression

  Scenario: place an order and check the details
    Given login the application with "preethi.medanki@gmail.com" and "Preethi21#"
    When order the "ZARA COAT 3" product
    When Enter the details and complete the payment
    Then check the Order history 