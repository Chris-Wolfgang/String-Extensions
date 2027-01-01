using System.Reflection;
using System.Text.RegularExpressions;

namespace Wolfgang.Extensions.String.Tests.DocExamples;

/// <summary>
/// Keeps <c>src/Wolfgang.Extensions.String/PACKAGE.md</c>, the readme packed into the NuGet package,
/// usable on nuget.org and in step with the public API.
/// </summary>
/// <remarks>
/// nuget.org renders a relative link as plain text and shows images only from an allowed list of hosts,
/// so every link must be absolute and every image must come from <c>img.shields.io</c>.
/// </remarks>
public sealed class PackageReadmeTests
{
    private static readonly Regex LinkTarget = new
    (
        @"\]\((?<target>[^)\s]+)\)",
        RegexOptions.CultureInvariant | RegexOptions.ExplicitCapture,
        TimeSpan.FromSeconds(1)
    );

    private static readonly Regex ImageTarget = new
    (
        @"!\[[^\]]*\]\((?<target>[^)\s]+)\)",
        RegexOptions.CultureInvariant | RegexOptions.ExplicitCapture,
        TimeSpan.FromSeconds(1)
    );



    // A row of the methods table: the signatures in the first column, the return type in the second.
    private static readonly Regex MethodRow = new
    (
        @"^\| (?<signatures>`[A-Z][^|]*) \| `(?<returns>[^`|]+)` \|",
        RegexOptions.CultureInvariant | RegexOptions.ExplicitCapture | RegexOptions.Multiline,
        TimeSpan.FromSeconds(1)
    );

    private static readonly Regex ReceiverType = new
    (
        @"\(this (?<type>[^\s,)]+)",
        RegexOptions.CultureInvariant | RegexOptions.ExplicitCapture,
        TimeSpan.FromSeconds(1)
    );



    [Fact]
    public async Task PackageReadme_when_read_lists_every_public_StringExtensions_method()
    {
        var readme = await ReadPackageReadmeAsync();

        var missing = typeof(StringExtensions)
            .GetMethods(BindingFlags.Public | BindingFlags.Static | BindingFlags.DeclaredOnly)
            .Select(m => m.Name)
            .Distinct(StringComparer.Ordinal)
            .Where(name => !readme.Contains("`" + name, StringComparison.Ordinal))
            .ToArray();

        Assert.Empty(missing);
    }



    [Theory]
    [InlineData("PACKAGE.md")]
    [InlineData("../../README.md")]
    public async Task The_methods_table_shows_the_receiver_and_return_type_each_method_has(string readme)
    {
        ArgumentNullException.ThrowIfNull(readme);

        var rows = MethodRow.Matches(await ReadFromSrcDirectoryAsync(readme));

        Assert.All
        (
            typeof(StringExtensions).GetMethods(BindingFlags.Public | BindingFlags.Static | BindingFlags.DeclaredOnly),
            method =>
            {
                var shown = rows
                    .Where(row => Regex.IsMatch(row.Groups["signatures"].Value, $"`{method.Name}[(`]", RegexOptions.None, TimeSpan.FromSeconds(1)))
                    .SelectMany
                    (
                        row => ReceiverType
                            .Matches(row.Groups["signatures"].Value)
                            .Select(receiver => (Receiver: receiver.Groups["type"].Value, Returns: row.Groups["returns"].Value))
                    )
                    .Distinct();

                Assert.Equal
                (
                    (Receiver: TypeName(method.GetParameters()[0]), Returns: TypeName(method.ReturnParameter)),
                    Assert.Single(shown)
                );
            }
        );
    }



    [Fact]
    public async Task PackageReadme_when_read_has_only_absolute_https_links()
    {
        var relative = LinkTarget
            .Matches(await ReadPackageReadmeAsync())
            .Select(m => m.Groups["target"].Value)
            .Where(target => !target.StartsWith("https://", StringComparison.Ordinal))
            .ToArray();

        Assert.Empty(relative);
    }



    [Fact]
    public async Task PackageReadme_when_read_has_images_only_from_img_shields_io()
    {
        var images = ImageTarget
            .Matches(await ReadPackageReadmeAsync())
            .Select(m => m.Groups["target"].Value)
            .ToArray();

        Assert.NotEmpty(images);
        Assert.All
        (
            images,
            target => Assert.StartsWith("https://img.shields.io/", target, StringComparison.Ordinal)
        );
    }



    // The type as the readmes write it: "string", "string?" or "IEnumerable<string>".
    private static string TypeName(ParameterInfo parameter)
    {
        var name = parameter.ParameterType == typeof(string) ? "string" : "IEnumerable<string>";

        return new NullabilityInfoContext().Create(parameter).ReadState == NullabilityState.Nullable
            ? name + "?"
            : name;
    }



    private static Task<string> ReadPackageReadmeAsync() => ReadFromSrcDirectoryAsync("PACKAGE.md");



    private static Task<string> ReadFromSrcDirectoryAsync(string relativePath)
        => File.ReadAllTextAsync
        (
            Path.Combine(DocExampleSource.FindSrcDirectory(AppContext.BaseDirectory), relativePath)
        );
}
