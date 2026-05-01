const Form = () => {
  return (
    <div className="w-[400px] bg-gradient-to-br from-[#212121] to-[#212121] p-8 text-white flex flex-col gap-5 rounded-2xl border-5 border-transparent [background:linear-gradient(#212121,#212121)_padding-box,linear-gradient(145deg,transparent_35%,#e81cff,#40c9ff)_border-box]">
      <span className="relative inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#e7029a_0%,#f472b6_50%,#bd5fff_100%)]">
      </span>
      <div className="form-container">
        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="mb-1 text-[#717171] font-semibold text-xs">
              Company Email
            </label>
            <input
              type="text"
              id="email"
              name="email"
              required
              className="w-full p-3 rounded-lg text-white bg-transparent border border-[#414141] focus:outline-none focus:border-[#e81cff]"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="textarea" className="mb-1 text-[#717171] font-semibold text-xs">
              How Can We Help You?
            </label>
            <textarea
              name="textarea"
              id="textarea"
              rows={10}
              cols={50}
              required
              defaultValue={"          "}
              className="w-full p-3 rounded-lg text-white bg-transparent border border-[#414141] resize-none h-24 focus:outline-none focus:border-[#e81cff]"
            />
          </div>
          <button
            type="submit"
            className="flex items-start justify-center self-start font-semibold text-[#717171] w-2/5 bg-[#313131] border border-[#414141] px-4 py-3 text-sm gap-2 mt-2 cursor-pointer rounded-md hover:bg-white hover:border-white active:scale-95"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;

// import React from 'react';

const Button = () => {
  return (
    <button className="relative inline-flex h-12 active:scale-95 transistion overflow-hidden rounded-lg p-[1px] focus:outline-none">
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#e7029a_0%,#f472b6_50%,#bd5fff_100%)]">
      </span>
      <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-slate-950 px-7 text-sm font-medium text-white backdrop-blur-3xl gap-2 undefined">
        Contact me
        <svg stroke="currentColor" fill="currentColor" strokeWidth={0} viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
          <path d="M429.6 92.1c4.9-11.9 2.1-25.6-7-34.7s-22.8-11.9-34.7-7l-352 144c-14.2 5.8-22.2 20.8-19.3 35.8s16.1 25.8 31.4 25.8H224V432c0 15.3 10.8 28.4 25.8 31.4s30-5.1 35.8-19.3l144-352z" />
        </svg>
      </span>
    </button>
  );
}

// export default Button;
