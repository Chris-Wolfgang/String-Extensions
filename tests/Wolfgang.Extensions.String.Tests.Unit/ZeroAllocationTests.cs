#if NET5_0_OR_GREATER
using System;
using Xunit;

namespace Wolfgang.Extensions.String.Tests.Unit;

/// <summary>
/// Asserts that the call shapes documented as allocation-free stay allocation-free, and that
/// <see cref="StringExtensions.PadCenter(string, int, char)"/> allocates only its result, measured with
/// <see cref="GC.GetAllocatedBytesForCurrentThread"/> over many iterations after a warm-up pass, keeping
/// the smallest of several measured passes.
/// </summary>
/// <remarks>
/// <para>
/// Documented zero-allocation call shapes (each returns an existing instance):
/// </para>
/// <list type="bullet">
/// <item><description><c>Left</c> / <c>Right</c> when <c>length</c> is at least the string's length (the
/// same instance), when <c>length</c> is 0 (<see cref="string.Empty"/>), and for a <see langword="null"/>
/// string.</description></item>
/// <item><description><c>PadCenter</c> (both overloads) when <c>totalWidth</c> is less than or equal to the
/// string's length (the same instance).</description></item>
/// </list>
/// <para>
/// One allocation: <c>PadCenter</c> that pads allocates exactly its result string on .NET 8 and later
/// (<c>string.Create</c>); the test compares it with a plain <c>new string(char, int)</c> of the same length.
/// <c>Left</c> / <c>Right</c> that cut allocate the substring, which is not asserted here. What the case
/// conversions allocate is asserted in <see cref="CaseConversionBufferTests"/>.
/// </para>
/// <para>
/// The class shares a test collection with <see cref="CaseConversionBufferTests"/>, so the two never run at
/// the same time: that class converts a very long string, and the garbage collection it causes would show
/// up in a measurement taken on another thread.
/// </para>
/// <para>
/// Guarded on NET5_0_OR_GREATER: <see cref="GC.GetAllocatedBytesForCurrentThread"/> does not exist on the
/// .NET Framework targets, and net5.0-net7.0 run the netstandard2.0 asset, so the single-allocation test
/// is guarded on NET8_0_OR_GREATER.
/// </para>
/// </remarks>
[Collection(AllocationMeasurements.Name)]
public class ZeroAllocationTests
{
    private const int Iterations = 10_000;

    private const int MeasuredPasses = 5;

    private const string Value = "Sample Text";



    [Fact]
    public void Left_when_length_covers_the_string_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => Value.Left(Value.Length + 5));
    }



    [Fact]
    public void Left_when_length_is_0_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => Value.Left(0));
    }



    [Fact]
    public void Left_when_passed_null_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => ((string?)null).Left(3));
    }



    [Fact]
    public void Right_when_length_covers_the_string_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => Value.Right(Value.Length));
    }



    [Fact]
    public void Right_when_length_is_0_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => Value.Right(0));
    }



    [Fact]
    public void Right_when_passed_null_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => ((string?)null).Right(3));
    }



    [Fact]
    public void PadCenter_string_int_when_totalWidth_is_less_than_length_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => Value.PadCenter(Value.Length - 1));
    }



    [Fact]
    public void PadCenter_string_int_char_when_totalWidth_is_less_than_length_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => Value.PadCenter(3, '*'));
    }



    [Fact]
    public void PadCenter_string_int_when_totalWidth_equals_length_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => Value.PadCenter(Value.Length));
    }



    [Fact]
    public void PadCenter_string_int_char_when_totalWidth_equals_length_allocates_zero_bytes()
    {
        AssertZeroAllocation(() => Value.PadCenter(Value.Length, '*'));
    }

#if NET8_0_OR_GREATER


    [Fact]
    public void PadCenter_string_int_char_when_padding_allocates_only_the_result_string()
    {
        const int width = 80;

        var expected = MeasureBytes(() => new string('*', width));
        var actual = MeasureBytes(() => Value.PadCenter(width, '*'));

        Assert.Equal(expected, actual);
    }
#endif



    private static void AssertZeroAllocation(Func<string?> call)
    {
        var allocated = MeasureBytes(call);

        Assert.True
        (
            allocated == 0,
            $"Expected 0 bytes allocated over {Iterations} calls, measured {allocated} bytes."
        );
    }



    private static long MeasureBytes(Func<string?> call)
    {
        // Warm-up with a full pass: JIT compilation and first-call type loading allocate a few bytes
        // once. That is not the call's cost, so it stays out of the measured passes.
        for (var i = 0; i < Iterations; i++)
        {
            _ = call();
        }

        // Tiered-JIT promotion runs after a time delay, not a call count, so it can still land in a
        // measured pass after the warm-up and add a one-off allocation of a few kilobytes. Measure
        // several passes and keep the smallest: a real per-call allocation shows up in every pass,
        // a one-off cannot.
        var smallest = long.MaxValue;
        for (var pass = 0; pass < MeasuredPasses; pass++)
        {
            var before = GC.GetAllocatedBytesForCurrentThread();
            for (var i = 0; i < Iterations; i++)
            {
                _ = call();
            }

            smallest = Math.Min(smallest, GC.GetAllocatedBytesForCurrentThread() - before);
        }

        return smallest;
    }
}
#endif
