import React, { useState } from 'react'
import BlurCircle from './BlurCircle'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const DateSelect = ({ dateTime, id }) => {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(null)

  const onBookHandler = () => {
    if (!selected) {
      return toast.error('Please select a date')
    }

    navigate(`/movies/${id}/${selected}`)
    window.scrollTo(0, 0)
  }

  return (
    <div id="dateSelect" className="pt-30">
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-10
        p-8 bg-primary/10 border border-primary/20 rounded-lg">

        <BlurCircle top="-100px" left="-100px" />
        <BlurCircle top="100px" right="0px" />

        <div>
          <p className="text-lg font-semibold">Choose Date</p>

          <div className="flex items-center gap-6 text-sm mt-5">
            <ChevronLeftIcon
              width={28}
              className="cursor-pointer opacity-60 hover:opacity-100"
            />

            <span className="grid grid-cols-3 md:flex flex-wrap md:max-w-lg gap-4">
              {dateTime &&
                Object.keys(dateTime).map((date) => {
                  const parsedDate = new Date(date)

                  return (
                    <button
                      key={date}
                      onClick={() => setSelected(date)}
                      className={`flex flex-col items-center justify-center
                        h-14 w-14 rounded cursor-pointer transition
                        ${
                          selected === date
                            ? 'bg-primary text-white'
                            : 'border border-primary/70'
                        }`}
                    >
                      <span>{parsedDate.getDate()}</span>
                      <span>
                        {parsedDate.toLocaleDateString('en-US', {
                          month: 'short',
                        })}
                      </span>
                    </button>
                  )
                })}
            </span>

            <ChevronRightIcon
              width={28}
              className="cursor-pointer opacity-60 hover:opacity-100"
            />
          </div>
        </div>

        <button
          onClick={onBookHandler}
          className="bg-primary text-white px-8 py-2 mt-6 rounded
          hover:bg-primary/90 transition-all cursor-pointer"
        >
          Book Now
        </button>
      </div>
    </div>
  )
}

export default DateSelect
