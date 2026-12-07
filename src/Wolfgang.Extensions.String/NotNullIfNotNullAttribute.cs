// Polyfill: the compiler looks the type up in this exact namespace, and the property mirrors the
// BCL attribute's shape. File-wide disables (outside the #if) instead of "disable once" comments,
// which InspectCode honoured on some runs and not on others (#412).
// ReSharper disable CheckNamespace
// ReSharper disable UnusedAutoPropertyAccessor.Global
#if !NETCOREAPP3_0_OR_GREATER && !NETSTANDARD2_1_OR_GREATER
namespace System.Diagnostics.CodeAnalysis;

/// <summary>
/// The output is not <see langword="null"/> when the named parameter is not <see langword="null"/>.
/// net462 and netstandard2.0 do not ship this attribute; the compiler honours a copy declared in the
/// library, so the nullable annotations are the same on every target.
/// </summary>
[AttributeUsage(AttributeTargets.Parameter | AttributeTargets.Property | AttributeTargets.ReturnValue, AllowMultiple = true, Inherited = false)]
internal sealed class NotNullIfNotNullAttribute : Attribute
{
    /// <summary>Initializes the attribute with the associated parameter name.</summary>
    /// <param name="parameterName">The parameter whose null state decides the output's.</param>
    public NotNullIfNotNullAttribute(string parameterName) => ParameterName = parameterName;



    /// <summary>Gets the associated parameter name.</summary>
    public string ParameterName { get; }
}
#endif
