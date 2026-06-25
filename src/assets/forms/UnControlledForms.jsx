import React from 'react'

const UnControlledForms = () => {
    
  return (
    <div>
        <form action="">
            <label htmlFor="user">User name:</label>
            <input type="text" name='user' id='user' />
            <br /><br />
            <label htmlFor="password">User password:</label>
            <input type="password" name="password" id="password" />
            <br /><br />
            <button>Submit</button>
        </form>
    </div>
  )
}

export default UnControlledForms