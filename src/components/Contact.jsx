import { FaEnvelope, FaMapMarkedAlt, FaPhone } from "react-icons/fa";

function Contact()
{
    return(
        <div 
        className="flex flex-col items-center justify-center min-h-screen py-12 px-4 bg-cover bg-center relative"
        style={{backgroundImage:"url('https://images.openai.com/static-rsc-4/3-7TmuSnmcnQfIMQWNFD5leqa2m7a0Ds0sL5dP02unPXawUmi0XJ4Y6DVCSwg0HhJg9VlWrARTkZSOxpydERL0ZST5TpOQwItjZm-cUGnQUVYshQcoi0EQ3wWzsUNg4hQdt-FMcPnLKCLd52SV2U4uQLDFvTos1n5PX8ZCedxiWpWzP2QKd8qKUnyEFx2RKC?purpose=fullsize')"}}
        > 
            <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"></div>

            <div className="relative bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-lg border border-white/50 hover:shadow-purple-200/40 transition-all duration-500"> 
                
                <div className="text-center mb-6">
                    <h1 className="text-4xl font-bold text-center mb-2 text-slate-800"> 
                        Contact Us  
                    </h1>

                    <div className="w-16 h-1 bg-gradient-to-r from-purple-600 to-red-500 mx-auto rounded-full"></div>
                </div>

                <p className="text-gray-600 text-center mb-6 leading-6"> 
                   We would love to hear from you! Please fill out the form below or contact us directly.
                </p> 
 
                <form className="space-y-4"> 
                    <div> 
                        <label className="block text-sm font-medium text-gray-700"> 
                            Name 
                        </label> 
                        <input 
                            type="text" 
                            required  
                            placeholder="Enter your name"
                            className="mt-1 block w-full border border-gray-300 rounded-lg p-3 
                            bg-white/80
                            focus:outline-none focus:ring-2 focus:ring-purple-500 
                            focus:border-purple-500
                            transition-all duration-300
                            hover:border-gray-400"
                        /> 
                    </div> 
 
                    <div> 
                        <label className="block text-sm font-medium text-gray-700"> 
                            Email 
                        </label> 
                        <input 
                            type="email" 
                            required
                            placeholder="Enter your email"
                            className="mt-1 block w-full border border-gray-300 rounded-lg p-3 
                            bg-white/80
                            focus:outline-none focus:ring-2 focus:ring-purple-500 
                            focus:border-purple-500
                            transition-all duration-300
                            hover:border-gray-400"
                        /> 
                    </div> 
 
                    <div> 
                        <label className="block text-sm font-medium text-gray-700"> 
                            Message 
                        </label> 
                        <textarea 
                            rows="4"  
                            required
                            placeholder="Write your message..."
                            className="mt-1 block w-full border border-gray-300 rounded-lg p-3 
                            bg-white/80
                            focus:outline-none focus:ring-2 focus:ring-purple-500 
                            focus:border-purple-500
                            transition-all duration-300
                            hover:border-gray-400
                            resize-none"
                        /> 
                    </div> 

                    <button 
                        className="w-full 
                        bg-gradient-to-r from-purple-600 to-red-500
                        text-white py-3 rounded-lg 
                        font-semibold
                        shadow-md
                        hover:from-purple-700 hover:to-red-600
                        hover:shadow-lg
                        hover:-translate-y-0.5
                        active:translate-y-0
                        transition-all duration-300"
                    > 
                        Send Message 
                    </button> 
                </form> 
 
                <div className="mt-8 pt-6 border-t border-gray-200 text-center"> 
                    <h2 className="text-lg font-semibold text-slate-800"> 
                        Contact Information  
                    </h2> 

                    <div className="flex flex-col items-center space-y-3 mt-5"> 
                        
                        <div className="flex items-center w-full max-w-xs p-3 rounded-lg bg-slate-50 hover:bg-purple-50 transition-colors duration-300"> 
                            <FaPhone className="text-purple-600 mr-3"/> 
                            <span className="text-gray-600">+91 1234567890</span> 
                        </div> 

                        <div className="flex items-center w-full max-w-xs p-3 rounded-lg bg-slate-50 hover:bg-purple-50 transition-colors duration-300"> 
                            <FaEnvelope className="text-purple-600 mr-3"/> 
                            <span className="text-gray-600 text-sm">infoemartOfficial@gmail.com</span> 
                        </div> 

                        <div className="flex items-center w-full max-w-xs p-3 rounded-lg bg-slate-50 hover:bg-purple-50 transition-colors duration-300"> 
                            <FaMapMarkedAlt className="text-purple-600 mr-3"/> 
                            <span className="text-gray-600">Delhi</span> 
                        </div> 

                    </div> 
                </div> 

            </div> 
                 
        </div> 
    )
}

export default Contact;