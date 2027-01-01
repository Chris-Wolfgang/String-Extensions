using System;
using Xunit;

namespace Wolfgang.Extensions.String.Tests.Fuzz;

public class FuzzPropertyAttributeTests
{
    [Theory]
    [InlineData(null, FuzzPropertyAttribute.DefaultMaxTest)]
    [InlineData("", FuzzPropertyAttribute.DefaultMaxTest)]
    [InlineData("1", 1)]
    [InlineData("100000", 100_000)]
    public void ResolveMaxTest_when_value_is_given_returns_expected_case_count(string? value, int expected)
    {
        Assert.Equal(expected, FuzzPropertyAttribute.ResolveMaxTest(value));
    }



    [Theory]
    [InlineData("abc")]
    [InlineData("0")]
    [InlineData("-5")]
    [InlineData("100_000")]
    [InlineData("100,000")]
    [InlineData("100000 ")]
    [InlineData(" ")]
    public void A_value_that_is_set_but_is_not_a_positive_whole_number_throws_and_names_the_value(string value)
    {
        var exception = Assert.Throws<InvalidOperationException>(() => FuzzPropertyAttribute.ResolveMaxTest(value));

        Assert.Contains
        (
            $"'{value}'",
            exception.Message,
            StringComparison.Ordinal
        );
    }



    [Fact]
    public void Constructor_when_called_takes_MaxTest_from_FSCHECK_MAX_TESTS()
    {
        Assert.Equal
        (
            FuzzPropertyAttribute.ResolveMaxTest(Environment.GetEnvironmentVariable("FSCHECK_MAX_TESTS")),
            new FuzzPropertyAttribute().MaxTest
        );
    }
}
