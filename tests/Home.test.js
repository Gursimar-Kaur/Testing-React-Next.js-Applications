import { render, screen, act} from '@testing-library/react';
import '@testing-library/jest-dom'

import { http,HttpResponse } from 'msw'; // this will essentially mock the rest calls.
import { setupServer } from 'msw/node'; // we'll set up a "mocked" server

import { BASE_URL } from '../utils/api/base.js'; // we'll need this for our "mocked" server
import Home from '../pages/index.js'
const TEST_URL = 'https:\/\/images.dog.ceo\/breeds\/terrier-cairn\/n02096177_342.jpg';

const server = setupServer(
    http.get(`${BASE_URL}/api/breeds/image/random`, () => {
        // respond using a mocked JSON body
        return HttpResponse.json(
            {"status":"success",
            "message": TEST_URL,
            }
        )
    }) 
);
 
beforeAll(() => {
  server.listen();
});
afterEach(() => server.resetHandlers());
afterAll(() => {
  server.close();
});

test("test title is redered correctly", async () => {
    await act( () => {
        render(<Home/>)
    })
    const titleElement = screen.getByText("Welcome to Dinder")
    
    expect(titleElement).toBeInTheDocument();
})

test("test buttons are redered correctly", async () => {
    await act( () => {
        render(<Home/>)
    })
    const nopeBtn = screen.getByText("Nope");
    const likeBtn = screen.getByText("Like")
    
    expect(nopeBtn).toBeInTheDocument();
    expect(likeBtn).toBeInTheDocument();
})

test("test img is loaded correctly", async () => {
    await act( () => {
        render(<Home/>)
    })
    const imageElement = screen.getByTestId("dog-image")
    
    expect(imageElement).toBeInTheDocument();
    expect(imageElement).toHaveAttribute("src", TEST_URL);
})

test("test if img is changed to new one after like", async () => {
    await act( () => {
        render(<Home/>)
    })
    const NEW_URL = "https:\/\/images.dog.ceo\/breeds\/mountain-bernese\/n02107683_4782.jpg"

    // create a new request 
    server.use(
         http.get(`${BASE_URL}/api/breeds/image/random`, () => {
        // respond using a mocked JSON body
        return HttpResponse.json(
            {"status":"success",
            "message": NEW_URL,
            }
        )
    }) 
    )
   
    const likeBtn = screen.getByText("Like")

    await act(async() => {
        likeBtn.click()
    })
    let newImageElement = screen.getByTestId("dog-image")
    expect(newImageElement).toHaveAttribute("src", NEW_URL);
})

test("test if img is changed to new one after nope", async () => {
    await act( () => {
        render(<Home/>)
    })
    const NEW_SEC_URL = "https:\/\/images.dog.ceo\/breeds\/hound-afghan\/n02088094_13879.jpg"

    // create a new request 
    server.use(
         http.get(`${BASE_URL}/api/breeds/image/random`, () => {
        return HttpResponse.json(
            {"status":"success",
            "message": NEW_SEC_URL,
            }
        )
    }) 
    )
   
    const nopeBtn = screen.getByText("Nope");

    await act(async() => {
        nopeBtn.click()
    })
    let newImageElement = screen.getByTestId("dog-image")
    expect(newImageElement).toHaveAttribute("src", NEW_SEC_URL);
})


