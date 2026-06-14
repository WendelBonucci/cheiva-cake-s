import ProductMain from "@/components/Home/Sections/ProductMain/ProductMain";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
    // No Next.js moderno (App Router), precisamos aguardar o params antes de passar adiante
    const resolvedParams = await params; 

    return (
        <main className="min-h-screen bg-white">
            {/* Repassando os parâmetros corrigidos para o seu componente */}
            <ProductMain params={resolvedParams} />
        </main>
    );
}