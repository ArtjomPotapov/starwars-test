"use client";
import { useQuery } from "@apollo/client/react";
import { PERSON } from "@/app/graphql/queries";
import { useParams } from "next/navigation";

export default function CharacterPage() {
    const params = useParams<{ id: string }>();
    const decodedId = decodeURIComponent(params.id);

    const { data, loading, error } = useQuery(PERSON, {
        variables: { id: decodedId }
    });

    if (loading) {
        return (
            <div className="text-center">
                <div className="card p-4">Loading character...</div>
            </div>
        );
    }

    console.log(error);

    if (error) {
        return (
            <div className="text-center">
                <div className="card p-4 text-red-300">Unable to load character</div>
            </div>
        );
    }

    const person = data?.person;

    if (!person) {
        return (
            <div className="text-center">
                <div className="card p-4">Character not found</div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="card p-6">
                <h1 className="text-3xl font-bold mb-4">{person.name}</h1>
                
                <div className="mb-4">
                    <h3 className="font-semibold text-lg mb-2">Basic Info</h3>
                    <p><strong>Birth Year:</strong> {person.birthYear || 'Unknown'}</p>
                </div>

                <h2 className="font-semibold text-2xl mb-2">Species</h2>
                <hr className="border-gray-300 mb-4" />
                <div className="grid md:grid-cols-3 grid-cols-2 gap-4 mb-6">
                    <div className="md:text-left">
                        <h3 className="font-semibold text-lg mb-2">Name</h3>
                        <p>{person.species?.name || 'Unknown'}</p>
                    </div>

                    <div className="md:text-center">
                        <h3 className="font-semibold text-lg mb-2">Classification</h3>
                        <p>{person.species?.classification || 'Unknown'}</p>
                    </div>

                    <div className="md:text-right">
                        <h3 className="font-semibold text-lg mb-2">Language</h3>
                        <p>{person.species?.language || 'Unknown'}</p>
                    </div>
                </div>

                <h2 className="font-semibold text-2xl mb-2">Homeworld</h2>
                <hr className="border-gray-300 mb-4" />
                <div className="grid md:grid-cols-3 grid-cols-2 gap-4 mb-6">
                    <div className="md:text-left">
                        <h3 className="font-semibold text-lg mb-2">Name</h3>
                        <p>{person.homeworld?.name || 'Unknown'}</p>
                    </div>

                    <div className="md:text-center">
                        <h3 className="font-semibold text-lg mb-2">Population</h3>
                        <p>{person.homeworld?.population || 'Unknown'}</p>
                    </div>

                    <div className="md:text-right">
                        <h3 className="font-semibold text-lg mb-2">Diameter</h3>
                        <p>{person.homeworld?.diameter || 'Unknown'}</p>
                    </div>

                    <div className="md:text-left">
                        <h3 className="font-semibold text-lg mb-2">Climate</h3>
                        <p>{person.homeworld?.climate || 'Unknown'}</p>
                    </div>

                    <div className="md:text-center">
                        <h3 className="font-semibold text-lg mb-2">Gravity</h3>
                        <p>{person.homeworld?.gravity || 'Unknown'}</p>
                    </div>

                    <div className="md:text-right">
                        <h3 className="font-semibold text-lg mb-2">Terrain</h3>
                        <p>{person.homeworld?.terrain || 'Unknown'}</p>
                    </div>
                </div>
                
                <h2 className="font-semibold text-2xl mb-2">Films</h2>
                <hr className="border-gray-300 mb-4" />
                <div className="mb-6">
                    <p><strong>Total:</strong> {person.filmConnection?.films?.length || 0} film(s)</p>
                    {person.filmConnection?.films && person.filmConnection.films.length > 0 && (
                        <div className="mt-4">
                            <h3 className="font-semibold text-lg mb-2">Movies:</h3>
                            <ul className="list-disc list-inside space-y-1">
                                {person.filmConnection.films.map((film: any) => (
                                    <li key={film.id}>
                                        <strong>{film.title}</strong> ({film.releaseDate})
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
                
                <div className="mt-6">
                    <a 
                        href="/" 
                        className="btn"
                    >
                        ← Back to Characters
                    </a>
                </div>
            </div>
        </div>
    );
}