using System;
using System.Globalization;
using FsCheck.Xunit;

namespace Wolfgang.Extensions.String.Tests.Fuzz;

/// <summary>
/// An FsCheck <see cref="PropertyAttribute"/> whose case count comes from the
/// <c>FSCHECK_MAX_TESTS</c> environment variable. Unset (local runs and PR CI) it is
/// FsCheck's default of 100 cases per property; the weekly <c>fuzz.yaml</c> run sets it to
/// 100,000 (#100). A value that is set but is not a positive whole number fails every
/// property instead of quietly running the default count. A failing property prints a <c>Replay</c> seed; pass it as
/// <c>[FuzzProperty(Replay = "...")]</c> to re-run the shrunk case deterministically.
/// </summary>
[AttributeUsage(AttributeTargets.Method | AttributeTargets.Property, AllowMultiple = false)]
public sealed class FuzzPropertyAttribute : PropertyAttribute
{
    /// <summary>The case count used when <c>FSCHECK_MAX_TESTS</c> is unset or empty.</summary>
    public const int DefaultMaxTest = 100;



    /// <summary>Initializes the attribute with the case count from the environment.</summary>
    public FuzzPropertyAttribute()
    {
        MaxTest = ResolveMaxTest(Environment.GetEnvironmentVariable("FSCHECK_MAX_TESTS"));
    }



    /// <summary>
    /// Parses <paramref name="value"/> as a positive case count. A null or empty value gives
    /// <see cref="DefaultMaxTest"/>.
    /// </summary>
    /// <exception cref="InvalidOperationException">
    /// <paramref name="value"/> is set but is not a positive whole number written with digits
    /// only. A deep run that asked for 100,000 cases must not pass after running 100.
    /// </exception>
    internal static int ResolveMaxTest(string? value)
    {
        if (string.IsNullOrEmpty(value))
        {
            return DefaultMaxTest;
        }

        if (int.TryParse(value, NumberStyles.None, CultureInfo.InvariantCulture, out var count) && count > 0)
        {
            return count;
        }

        throw new InvalidOperationException
        (
            $"FSCHECK_MAX_TESTS is '{value}', which is not a positive whole number written with digits only. " +
            "Unset it to run the default number of cases."
        );
    }
}
