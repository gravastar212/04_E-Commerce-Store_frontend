import { Fragment } from 'react'
import { NavLink } from 'react-router'
import { Menu, Transition } from '@headlessui/react'

export default function Navbar() {
  return (
    <nav className="p-4 bg-gray-800 text-white flex justify-between">
      <NavLink to="/" className="font-bold">Electronics Store</NavLink>
      <div className="flex space-x-4">
        <NavLink to="/cart">Cart</NavLink>
        <NavLink to="/login">Login</NavLink>
        <Menu as="div" className="relative inline-block text-left">
          <Menu.Button>User ▾</Menu.Button>
          <Transition as={Fragment}>
            <Menu.Items className="absolute right-0 mt-2 w-40 bg-white text-black border">
              <Menu.Item>
                {({ active }) => (  
                  <button className={`${active && 'bg-gray-200'} w-full px-4 py-2`}>
                    Profile
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button className={`${active && 'bg-gray-200'} w-full px-4 py-2`}>
                    Logout
                  </button>
                )}
              </Menu.Item>
            </Menu.Items>
          </Transition>
        </Menu>
      </div>
    </nav>
  )
}
