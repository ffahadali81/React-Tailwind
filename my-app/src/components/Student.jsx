/*
function Student(props) {
  return (
    <div>
    <h1>My name is {props.name}</h1>
    <h2>My age is {props.age}</h2>
    <h3>I live in {props.city}</h3>
    </div>
  );
}

export default Student;
*/


/*function Student({ name, age, city }) {
    return <h1>{name}</h1>;
    /*<h3>{age}</h3>;*/
    /*<h3>{city}</h3>;*/
    /*<h1>My name is {name}, I am {age} years old and I live in {city}</h1>;*/
    /*
    (
        <div>
            <h1>{name}</h1>
            <h2>{age}</h2>
            <h3>{city}</h3>
        </div> 
    );
}*/
 

/*
function Student({ name, age, city }) {
    return (
        <div>
            <h1 className= "text-center text-3xl font-bold text-blue-600 bg-gray-300 p-2 m-4">My name is {name}</h1>
            <h2 className= "text-left text-xl font-semibold text-gray-700">My age is {age}</h2>
            <h3 className= "text-right text-sm font-normal text-red-600">I live in {city}</h3>
        </div>
    );
}
export default Student;*/


function Student({ name, age, city, image }) {
  return (
    <div className="bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm">

        <h1 className="text-2xl font-bold text-blue-600">
          Student Card
        </h1>

        <p className="text-gray-600 mt-2">
          Name:{name}
        </p>

        <p className="text-gray-600">
            Age: {age}
        </p>

        <p className="text-gray-600">
            City: {city}
        </p>

    
          <img src={image} alt={name} className="w-32 h-32 rounded-sm object-cover" />
        

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-4">
          View Profile
        </button>

      </div>
    </div>
  );
}

export default Student;
